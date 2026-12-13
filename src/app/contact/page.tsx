import type { Metadata } from "next";
import React from "react";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Shriram VS via email, LinkedIn, or GitHub. Replies within 24 hours.",
};

export default function ContactPage() {
  return <ContactClient />;
}
