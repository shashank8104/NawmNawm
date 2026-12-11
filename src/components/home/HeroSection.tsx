"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  BotanicalBranch,
  ButterflyIllustration,
  StorybookCloud,
  WildflowerSprig,
} from "@/components/illustrations/StorybookIllustrations";
import { trackEvent } from "@/lib/analytics";

export function HeroSection() {
  return (
    <section className="relative min-h-[92vh] pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden bg-ivory paper-grain flex items-center">
      {/* Ambient Storybook Clouds */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 14, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-24 left-[6%] w-32 sm:w-44 opacity-70"
      >
        <StorybookCloud />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -12, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-32 right-[10%] w-28 sm:w-40 opacity-55 hidden md:block"
      >
        <StorybookCloud />
      </motion.div>

      {/* Botanical Corners */}
      <div className="pointer-events-none absolute -top-4 -left-8 w-44 sm:w-60 opacity-75">
        <BotanicalBranch />
      </div>
      <div className="pointer-events-none absolute bottom-0 right-0 w-44 sm:w-64 opacity-70 translate-y-6">
        <BotanicalBranch flip />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typography */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full bg-sage/70 border border-olive/40 px-4 py-1.5 text-xs font-medium tracking-wide text-dark-brown"
            >
              <Sparkles className="h-3.5 w-3.5 text-earth" />
              <span>A little world of love, nourishment &amp; childhood</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-dark-brown leading-[1.12]"
            >
              Little Tummies.{" "}
              <span className="block text-earth italic font-normal mt-1">
                Big Beginnings.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-serif text-xl sm:text-2xl text-earth"
            >
              From a Mom&rsquo;s Heart to Your Child&rsquo;s Bowl.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="text-base sm:text-lg text-earth/85 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Thoughtfully inspired by family traditions. Created with care for
              little moments.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <Link
                href="/our-story"
                onClick={() =>
                  trackEvent("hero_cta_click", { label: "Discover Our Story" })
                }
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-dark-brown px-7 py-3.5 text-sm sm:text-base font-medium text-ivory shadow-sm transition-all hover:bg-earth hover:shadow-md hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-earth"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/miniposhan"
                onClick={() =>
                  trackEvent("hero_cta_click", { label: "Meet MiniPoshan" })
                }
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-ivory-light border border-sand/60 px-7 py-3.5 text-sm sm:text-base font-medium text-dark-brown transition-all hover:bg-sage/60 hover:border-olive hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-earth"
              >
                <span>Meet MiniPoshan</span>
              </Link>
            </motion.div>
          </div>

          {/* Right Editorial Photography + Storybook Surroundings */}
          <div className="lg:col-span-6 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: "easeOut" }}
              className="relative w-full max-w-md sm:max-w-lg"
            >
              {/* Soft warm halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[3rem] bg-sage/45 blur-2xl"
              />

              {/* Arch frame with photorealistic mother & baby */}
              <div className="relative overflow-hidden rounded-t-[10rem] rounded-b-[2.5rem] border-4 border-ivory-light shadow-[0_24px_60px_-15px_rgba(73,55,43,0.22)] aspect-[4/4.6] bg-parchment">
                <Image
                  src="/images/mother-baby/hero-mother-baby.jpg"
                  alt="Smiling mother gently holding her 9-month-old baby in a sunlit home"
                  fill
                  priority
                  sizes="(max-width: 768px) 92vw, 520px"
                  className="object-cover object-center"
                />
              </div>

              {/* Floating Butterflies & Wildflowers */}
              <motion.div
                aria-hidden="true"
                animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 right-4 sm:right-8 w-12 sm:w-14"
              >
                <ButterflyIllustration />
              </motion.div>

              <motion.div
                aria-hidden="true"
                animate={{ y: [0, 8, 0], rotate: [3, -3, 3] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-14 -left-5 sm:-left-8 w-10 sm:w-12"
              >
                <ButterflyIllustration color="#A7B58A" />
              </motion.div>

              <div
                aria-hidden="true"
                className="absolute -bottom-6 -right-4 w-16 sm:w-20"
              >
                <WildflowerSprig />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Gentle scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-12 flex flex-col items-center gap-2 text-xs tracking-widest uppercase text-earth/70"
        >
          <span>Scroll to enter the story</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-6 w-px bg-sand"
          />
        </motion.div>
      </div>
    </section>
  );
}
