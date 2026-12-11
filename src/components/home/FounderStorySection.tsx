"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Quote } from "lucide-react";
import {
  BotanicalBranch,
  WildflowerSprig,
} from "@/components/illustrations/StorybookIllustrations";
import { trackEvent } from "@/lib/analytics";

export function FounderStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !trackedRef.current) {
          trackedRef.current = true;
          trackEvent("founder_story_view");
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-ivory-light overflow-hidden"
    >
      <div className="pointer-events-none absolute top-4 right-0 w-44 sm:w-56 opacity-55">
        <BotanicalBranch flip />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Photography */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative overflow-hidden rounded-[2.25rem] border-4 border-ivory shadow-[0_20px_50px_-15px_rgba(73,55,43,0.18)] aspect-[4/4.2] bg-parchment">
              <Image
                src="/images/mother-baby/founder-kitchen.jpg"
                alt="Mother holding her baby in a sunlit kitchen beside bowls of rice, lentils, and oats"
                fill
                sizes="(max-width: 1024px) 92vw, 560px"
                className="object-cover"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute -bottom-6 -left-4 w-16 sm:w-20"
            >
              <WildflowerSprig />
            </div>
          </motion.div>

          {/* Right Editorial Story */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="inline-block font-hand text-2xl text-earth">
              The story behind the brand
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-dark-brown leading-tight">
              Rooted in Tradition.{" "}
              <span className="italic font-normal text-earth block sm:inline">
                Made for Today&rsquo;s Little Moments.
              </span>
            </h2>

            <blockquote className="relative rounded-2xl bg-parchment/70 border border-sand/40 p-6 sm:p-7">
              <Quote className="h-6 w-6 text-sand mb-2" aria-hidden="true" />
              <p className="font-serif italic text-lg sm:text-xl text-dark-brown leading-relaxed">
                &ldquo;Motherhood brought me closer to the food traditions I grew
                up around — the recipes, the little preparation rituals and the
                care behind every bowl.&rdquo;
              </p>
            </blockquote>

            <p className="text-base text-earth/90 leading-relaxed">
              The founder&rsquo;s experience of motherhood, together with recipes
              and food practices shared by her mother and mother-in-law, sparked
              NawmNawm Foods. We believe busy modern parents deserve convenient
              choices that still honour the warmth, transparency, and care of
              family kitchens.
            </p>

            <div className="pt-2">
              <Link
                href="/our-story"
                className="inline-flex items-center gap-2 rounded-full bg-dark-brown px-7 py-3.5 text-sm font-medium text-ivory transition-all hover:bg-earth hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-earth"
              >
                <span>Read Our Story</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
