"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, CheckCircle2 } from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import {
  ButterflyIllustration,
  MeadowGrassStrip,
  WildflowerSprig,
} from "@/components/illustrations/StorybookIllustrations";
import { SOCIAL_LINKS } from "@/data/navigation";
import { trackEvent } from "@/lib/analytics";

export function CommunitySection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    trackEvent("contact_form_submit", { type: "newsletter_interest" });
    setEmail("");
  };

  return (
    <section className="relative py-20 sm:py-28 bg-ivory overflow-hidden">
      {/* Decorative Butterflies */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-[12%] w-11 opacity-75"
      >
        <ButterflyIllustration />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-[14%] w-10 opacity-75 hidden sm:block"
      >
        <ButterflyIllustration color="#A7B58A" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] bg-sage/35 border border-olive/35 p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden">
          <div className="relative z-10 flex flex-col items-center space-y-6">
            {/* Waving baby portrait */}
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-4 border-ivory-light shadow-lg bg-ivory">
              <Image
                src="/images/mother-baby/baby-waving.jpg"
                alt="Smiling baby sitting and waving hello"
                fill
                sizes="180px"
                className="object-cover"
              />
            </div>

            <div className="space-y-3 max-w-xl">
              <span className="font-hand text-2xl text-earth">
                Join our little community
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-dark-brown">
                Let&rsquo;s Grow Together.
              </h2>
              <p className="text-base text-earth/90 leading-relaxed">
                Follow our journey as we bring thoughtful food ideas to life,
                share behind-the-scenes development updates, and listen to
                parents.
              </p>
            </div>

            {/* Social & Contact CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-1">
              <a
                href={SOCIAL_LINKS.instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("instagram_click", { section: "community" })
                }
                className="inline-flex items-center gap-2 rounded-full bg-dark-brown px-7 py-3.5 text-sm font-medium text-ivory shadow-sm transition-all hover:bg-earth hover:shadow-md"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>Follow Our Journey</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-ivory-light border border-sand/60 px-7 py-3.5 text-sm font-medium text-dark-brown transition-all hover:bg-sage/60"
              >
                <Mail className="h-4 w-4" />
                <span>Send an Enquiry</span>
              </Link>
            </div>

            {/* Optional Updates Signup */}
            <div className="w-full max-w-md pt-4">
              {subscribed ? (
                <div className="inline-flex items-center gap-2 rounded-full bg-ivory-light border border-olive/50 px-5 py-2.5 text-sm text-dark-brown">
                  <CheckCircle2 className="h-4 w-4 text-olive" />
                  <span>Thank you! We&rsquo;ve noted your interest.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <label htmlFor="community-email" className="sr-only">
                    Email address for updates
                  </label>
                  <input
                    id="community-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email for launch updates"
                    className="flex-1 rounded-full bg-ivory-light border border-sand/50 px-5 py-3 text-sm text-dark-brown placeholder:text-earth/60 focus:outline-2 focus:outline-earth"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-earth px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-dark-brown"
                  >
                    Stay Informed
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Illustrated Garden Base */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-6 w-12 opacity-70"
          >
            <WildflowerSprig />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 right-6 w-12 opacity-70"
          >
            <WildflowerSprig />
          </div>
          <MeadowGrassStrip className="pointer-events-none absolute bottom-0 inset-x-0 h-8 w-full opacity-70" />
        </div>
      </div>
    </section>
  );
}
