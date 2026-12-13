import { NextRequest, NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

const ipBuckets = new Map<string, number[]>();

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  const prev = ipBuckets.get(ip) || [];
  const recent = prev.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    const oldest = recent[0];
    const retryAfterSec = Math.max(
      1,
      Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000)
    );
    ipBuckets.set(ip, recent);
    return { limited: true, retryAfterSec };
  }
  recent.push(now);
  ipBuckets.set(ip, recent);
  return { limited: false, retryAfterSec: 0 };
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;

  const formData = new URLSearchParams();
  formData.append("secret", secret);
  formData.append("response", token);
  if (ip !== "unknown") formData.append("remoteip", ip);

  const res = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData.toString(),
    }
  );
  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return Boolean(data.success);
}

async function sendBackupNotifications(payload: {
  name: string;
  email: string;
  message: string;
  sentAtIst: string;
}): Promise<boolean> {
  let delivered = false;

  const discordUrl = process.env.DISCORD_WEBHOOK_URL;
  if (discordUrl) {
    try {
      const res = await fetch(discordUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          embeds: [
            {
              title: "New Portfolio Message",
              color: 0x4f46e5,
              fields: [
                { name: "Name", value: payload.name, inline: true },
                { name: "Email", value: payload.email, inline: true },
                { name: "Sent At (IST)", value: payload.sentAtIst, inline: false },
                { name: "Message", value: payload.message.slice(0, 1024), inline: false },
              ],
            },
          ],
        }),
      });
      if (res.ok) delivered = true;
    } catch {
      /* backup best-effort */
    }
  }

  const tgToken = process.env.TELEGRAM_BOT_TOKEN;
  const tgChat = process.env.TELEGRAM_CHAT_ID;
  if (tgToken && tgChat) {
    try {
      const text = [
        "New Portfolio Message",
        `From: ${payload.name} <${payload.email}>`,
        `Time: ${payload.sentAtIst}`,
        "",
        payload.message,
      ].join("\n");
      const res = await fetch(
        `https://api.telegram.org/bot${tgToken}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: tgChat,
            text,
          }),
        }
      );
      if (res.ok) delivered = true;
    } catch {
      /* backup best-effort */
    }
  }

  return delivered;
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // 1. Honeypot check: bots filling hidden field receive silent 200
  const honeypot = typeof body.website === "string" ? body.website.trim() : "";
  if (honeypot.length > 0) {
    return NextResponse.json({ ok: true, message: "Received." }, { status: 200 });
  }

  // 2. Per-IP rate limiting
  const ip = getClientIp(req);
  const rate = isRateLimited(ip);
  if (rate.limited) {
    return NextResponse.json(
      {
        error: `Too many messages sent from this IP. Please try again in ${Math.ceil(
          rate.retryAfterSec / 60
        )} minute(s).`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  // 3. Server-side field validation
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const turnstileToken =
    typeof body.turnstileToken === "string" ? body.turnstileToken.trim() : "";

  if (!name || name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { error: "Please enter your name (2–120 characters)." },
      { status: 400 }
    );
  }
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (!message || message.length < 10 || message.length > 3000) {
    return NextResponse.json(
      { error: "Please write a message between 10 and 3,000 characters." },
      { status: 400 }
    );
  }

  // 4. Cloudflare Turnstile verification (when TURNSTILE_SECRET_KEY is configured)
  const humanVerified = await verifyTurnstile(turnstileToken, ip);
  if (!humanVerified) {
    return NextResponse.json(
      { error: "Human verification failed. Please complete the Turnstile check." },
      { status: 400 }
    );
  }

  const now = new Date();
  const sentAtIst =
    new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }).format(now) + " IST";

  // 5. Send primary email via Resend + auto-reply + backup webhook
  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "vsshriram77@gmail.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Shriram VS Portfolio <onboarding@resend.dev>";

  const backupSent = await sendBackupNotifications({
    name,
    email,
    message,
    sentAtIst,
  });

  if (!resendKey) {
    if (backupSent) {
      return NextResponse.json({
        ok: true,
        deliveredVia: "backup",
        sentAt: sentAtIst,
      });
    }
    return NextResponse.json(
      {
        error:
          "Email service is not configured yet (RESEND_API_KEY missing). Please email vsshriram77@gmail.com directly.",
      },
      { status: 503 }
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");

  const ownerRes = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: email,
      subject: `Portfolio Inquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Sent: ${sentAtIst}`,
        "",
        message,
      ].join("\n"),
      html: `
        <div style="font-family:-apple-system,BlinkMacSystemFont,Inter,sans-serif;max-width:600px;margin:0 auto;padding:24px;color:#0d0f14;">
          <h2 style="margin:0 0 12px;">New Portfolio Message</h2>
          <p style="margin:4px 0;color:#475569;"><strong>From:</strong> ${safeName} (${safeEmail})</p>
          <p style="margin:4px 0 18px;color:#475569;"><strong>Sent:</strong> ${escapeHtml(sentAtIst)}</p>
          <div style="padding:16px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0;line-height:1.6;">
            ${safeMessage}
          </div>
        </div>
      `,
    }),
  });

  if (!ownerRes.ok) {
    const errBody = await ownerRes.text().catch(() => "");
    if (backupSent) {
      return NextResponse.json({
        ok: true,
        deliveredVia: "backup",
        sentAt: sentAtIst,
      });
    }
    return NextResponse.json(
      {
        error:
          "Could not deliver message via email provider. Please try again or email vsshriram77@gmail.com directly.",
        detail: process.env.NODE_ENV === "development" ? errBody : undefined,
      },
      { status: 502 }
    );
  }

  // Best-effort visitor auto-reply ("Thanks, I'll reply within 24 hours")
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [email],
        reply_to: toEmail,
        subject: "Thanks for reaching out — Shriram VS",
        text: `Hi ${name},\n\nThanks for reaching out through my portfolio! I received your message and I'll reply within 24 hours.\n\nBest,\nShriram VS\nhttps://github.com/shribeingshri`,
      }),
    });
  } catch {
    /* auto-reply failure should not fail the primary submission */
  }

  return NextResponse.json({
    ok: true,
    deliveredVia: backupSent ? "resend+backup" : "resend",
    sentAt: sentAtIst,
  });
}
