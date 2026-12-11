"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ClipboardCheck,
  Factory,
  FlaskConical,
  PackageCheck,
  Scale,
  ShieldCheck,
} from "lucide-react";

const QUALITY_STAGES = [
  {
    title: "Thoughtful Formulation",
    description:
      "Recipes inspired by family kitchens are translated into documented, consistent product briefs.",
    icon: Scale,
  },
  {
    title: "Ingredient Specifications",
    description:
      "Clear sourcing and raw-material standards before any ingredient enters production.",
    icon: ClipboardCheck,
  },
  {
    title: "Laboratory Testing",
    description:
      "Independent lab panels covering microbiology, moisture, nutrition, and relevant contaminants.",
    icon: FlaskConical,
  },
  {
    title: "Manufacturing Standards",
    description:
      "Evaluating specialist partners for hygiene, process controls, and batch traceability.",
    icon: Factory,
  },
  {
    title: "Product Quality & Compliance",
    description:
      "Regulatory classification and label accuracy reviewed before any commercial release.",
    icon: ShieldCheck,
  },
  {
    title: "Packaging & Storage Validation",
    description:
      "Shelf-life and packaging suitability studies to protect freshness and clarity.",
    icon: PackageCheck,
  },
];

export function QualityCommitmentSection() {
  return (
    <section className="relative py-20 sm:py-28 bg-parchment/55 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content & 6 Quality Stages */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="font-hand text-2xl text-earth">
                Our commitment to quality
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-dark-brown">
                Care Goes Into Every Step.
              </h2>
              <p className="text-base text-earth/90 leading-relaxed max-w-2xl">
                Quality is a gate, not a marketing line. As MiniPoshan moves
                through formulation, laboratory testing, and regulatory review,
                every milestone is verified before a product ever reaches a
                family&rsquo;s bowl.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {QUALITY_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                return (
                  <motion.div
                    key={stage.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.05 }}
                    className="rounded-2xl bg-ivory-light/90 border border-sand/30 p-5 flex items-start gap-4"
                  >
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-sage/65 flex items-center justify-center text-dark-brown">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-base font-semibold text-dark-brown">
                        {stage.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-earth/85 mt-1 leading-relaxed">
                        {stage.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Ingredient Photography */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative overflow-hidden rounded-[2.25rem] border-4 border-ivory-light shadow-xl aspect-[4/4.3] bg-ivory">
              <Image
                src="/images/lifestyle/traditional-ingredients.jpg"
                alt="Close-up of rice, yellow lentils, rolled oats, almonds and pumpkin seeds in handcrafted bowls"
                fill
                sizes="(max-width: 1024px) 92vw, 460px"
                className="object-cover"
              />
            </div>
            <div className="rounded-2xl bg-ivory-light border border-sand/35 p-5 text-xs sm:text-sm text-earth leading-relaxed">
              <strong className="text-dark-brown font-medium">
                Transparency note:
              </strong>{" "}
              Final nutritional panels, FSSAI product classifications, and
              approved shelf-life statements will be published only upon
              completion of laboratory and regulatory review.{" "}
              <Link
                href="/ingredients"
                className="underline underline-offset-4 text-dark-brown font-medium hover:text-earth"
              >
                Explore ingredient transparency
              </Link>
              .
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
