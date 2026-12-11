"use client";

import React from "react";
import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import {
  FOOTER_COMPANY_LINKS,
  FOOTER_LEGAL_LINKS,
  FOOTER_PRODUCT_LINKS,
  SOCIAL_LINKS,
} from "@/data/navigation";
import { NawmNawmLogo } from "@/components/brand/NawmNawmLogo";
import {
  MeadowGrassStrip,
  WildflowerSprig,
} from "@/components/illustrations/StorybookIllustrations";
import { trackEvent } from "@/lib/analytics";

export function Footer() {
  return (
    <footer className="relative bg-parchment/75 border-t border-sand/30 overflow-hidden pt-16 pb-10">
      {/* Decorative meadow rim */}
      <div className="pointer-events-none absolute top-0 inset-x-0 opacity-45 -translate-y-1">
        <MeadowGrassStrip className="w-full h-10 rotate-180" />
      </div>

      <div className="pointer-events-none absolute right-8 bottom-12 opacity-40 hidden md:block">
        <WildflowerSprig className="w-16 h-24" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-sand/30">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <NawmNawmLogo />
            <p className="font-serif italic text-lg text-earth max-w-sm">
              &ldquo;From a Mom&rsquo;s Heart to Your Child&rsquo;s Bowl.&rdquo;
            </p>
            <p className="text-sm text-earth/85 max-w-sm leading-relaxed">
              A mother-inspired food company built around family food traditions,
              thoughtful nourishment, transparency, and care for modern parents.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href={SOCIAL_LINKS.instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("instagram_click", { section: "footer" })
                }
                className="inline-flex items-center gap-2 rounded-full bg-ivory border border-sand/40 px-4 py-2 text-xs font-medium text-dark-brown hover:bg-sage/60 transition-colors"
              >
                <InstagramIcon className="h-4 w-4 text-earth" />
                <span>{SOCIAL_LINKS.instagram.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-earth/70" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-ivory border border-sand/40 px-4 py-2 text-xs font-medium text-dark-brown hover:bg-sage/60 transition-colors"
              >
                <Mail className="h-4 w-4 text-earth" />
                <span>Enquire</span>
              </Link>
            </div>
          </div>

          {/* Product Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-earth/80">
              MiniPoshan & Craft
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_PRODUCT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-dark-brown/85 hover:text-dark-brown hover:underline underline-offset-4 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-earth/80">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-dark-brown/85 hover:text-dark-brown hover:underline underline-offset-4 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-earth/80">
              Legal
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-dark-brown/85 hover:text-dark-brown hover:underline underline-offset-4 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-earth/80">
          <p>
            © 2026 NawmNawm Foods. All rights reserved.
          </p>
          <p className="font-hand text-base text-earth">
            A thoughtful beginning. A world of little possibilities.
          </p>
        </div>
      </div>
    </footer>
  );
}
