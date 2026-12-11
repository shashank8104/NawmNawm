"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, HeartHandshake, Microscope, Sprout } from "lucide-react";

const PHILOSOPHY_CARDS = [
  {
    title: "Inspired by Traditions",
    description:
      "Family food traditions and everyday preparation practices passed down by mothers and grandmothers inspire everything we create.",
    image: "/images/lifestyle/cereal-bowl.jpg",
    imageAlt: "Warm ceramic bowl of traditional rice and pulses cereal",
    icon: Sprout,
    accent: "bg-sage/60",
  },
  {
    title: "Thoughtful Product Development",
    description:
      "Products are developed with careful attention to formulation discipline, laboratory testing, and responsible quality controls.",
    image: "/images/lifestyle/traditional-ingredients.jpg",
    imageAlt: "Whole grains, lentils, oats, almonds and seeds in ceramic bowls",
    icon: Microscope,
    accent: "bg-parchment",
  },
  {
    title: "Transparency and Trust",
    description:
      "Parents deserve clear, honest answers about what goes into a pack, how it is tested, and how it is prepared.",
    image: "/images/lifestyle/mother-feeding-baby.jpg",
    imageAlt: "Mother gently feeding her smiling baby with a wooden spoon",
    icon: HeartHandshake,
    accent: "bg-sage/60",
  },
];

export function FoodPhilosophySection() {
  return (
    <section className="relative py-20 sm:py-28 bg-sage/35 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-14">
          <span className="font-hand text-2xl text-earth">
            Our food philosophy
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-dark-brown">
            More Than Food. A Thoughtful Beginning.
          </h2>
          <p className="text-base text-earth/85 leading-relaxed">
            Built to bridge the warmth of family kitchens with the consistency
            and clarity modern parents expect.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PHILOSOPHY_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group rounded-[2rem] bg-ivory-light border border-sand/30 overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_44px_-15px_rgba(73,55,43,0.16)] flex flex-col"
              >
                <div className="relative h-56 w-full overflow-hidden bg-parchment">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 768px) 92vw, 380px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-7 flex-1 flex flex-col">
                  <div
                    className={`w-11 h-11 rounded-2xl ${card.accent} border border-sand/30 flex items-center justify-center text-dark-brown mb-4`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-dark-brown mb-2.5">
                    {card.title}
                  </h3>
                  <p className="text-sm sm:text-base text-earth/85 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/our-philosophy"
            className="inline-flex items-center gap-2 rounded-full bg-ivory-light border border-sand/60 px-7 py-3.5 text-sm font-medium text-dark-brown transition-all hover:bg-dark-brown hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-earth"
          >
            <span>Discover Our Philosophy</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
