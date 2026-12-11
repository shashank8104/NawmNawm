"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { MAIN_NAVIGATION } from "@/data/navigation";
import { NawmNawmLogo } from "@/components/brand/NawmNawmLogo";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ivory/90 backdrop-blur-md border-b border-sand/25 shadow-[0_4px_24px_-8px_rgba(73,55,43,0.08)]"
          : "bg-ivory/60 backdrop-blur-xs"
      }`}
    >
      <nav
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between"
        aria-label="Primary navigation"
      >
        <Link
          href="/"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-earth rounded-lg"
        >
          <NawmNawmLogo />
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-7">
          {MAIN_NAVIGATION.slice(0, 5).map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-sm font-medium transition-colors py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-earth rounded-sm ${
                  isActive
                    ? "text-dark-brown"
                    : "text-earth/85 hover:text-dark-brown"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-olive" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Desktop Right CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-dark-brown px-5 py-2.5 text-sm font-medium text-ivory transition-all hover:bg-earth hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-earth"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center rounded-full p-2.5 text-dark-brown hover:bg-sage/50 transition-colors focus-visible:outline-2 focus-visible:outline-earth"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden overflow-hidden border-t border-sand/25 bg-ivory-light/98 backdrop-blur-md"
          >
            <div className="px-6 py-6 flex flex-col gap-3">
              {MAIN_NAVIGATION.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-sage/60 text-dark-brown"
                        : "text-earth hover:bg-sage/30 hover:text-dark-brown"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-3 mt-2 border-t border-sand/20 flex flex-wrap gap-3 text-xs text-earth">
                <Link href="/ingredients" className="hover:underline">
                  Ingredients
                </Link>
                <span>•</span>
                <Link href="/preparation-guide" className="hover:underline">
                  Preparation Guide
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
