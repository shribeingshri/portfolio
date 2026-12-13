"use client";

import React from "react";
import Link, { LinkProps } from "next/link";
import { LiquidPalette, useLiquid } from "@/components/motion/LiquidContext";

interface LiquidLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>,
    LinkProps {
  href: string;
  palette?: LiquidPalette;
  sharedSlug?: string;
  children: React.ReactNode;
}

export function LiquidLink({
  href,
  palette,
  sharedSlug,
  onClick,
  children,
  ...rest
}: LiquidLinkProps) {
  const { navigateWithLiquid } = useLiquid();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    // Allow new-tab, external URLs, hash anchors, or download links to behave natively
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      rest.target === "_blank" ||
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("#")
    ) {
      return;
    }

    e.preventDefault();
    navigateWithLiquid(href, { palette, sharedSlug });
  };

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
