import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Born from a mother's heart—discover the founder story, family food traditions, and vision behind NawmNawm Foods and MiniPoshan.",
};

export default function OurStoryPage() {
  return (
    <div className="bg-ivory pt-28 sm:pt-32 pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="font-hand text-2xl text-earth">
              The heart behind NawmNawm Foods
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-dark-brown leading-tight">
              Born From a Mother&rsquo;s Heart.
            </h1>
            <blockquote className="rounded-2xl bg-parchment/75 border border-sand/40 p-6">
              <Quote className="h-5 w-5 text-sand mb-2" aria-hidden="true" />
              <p className="font-serif italic text-lg text-dark-brown leading-relaxed">
                &ldquo;Motherhood brought me closer to the food traditions I grew
                up around — the recipes, the little preparation rituals and the
                care behind every bowl.&rdquo;
              </p>
            </blockquote>
            <p className="text-base text-earth/90 leading-relaxed">
              NawmNawm Foods began not in a boardroom, but in the everyday
              moments of motherhood—watching a little one grow, remembering the
              recipes passed down by mothers and grandmothers, and wishing for
              food choices that feel both deeply familiar and reassuringly
              transparent.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2.25rem] border-4 border-ivory-light shadow-xl aspect-[4/4.2] bg-parchment">
              <Image
                src="/images/mother-baby/founder-kitchen.jpg"
                alt="Mother holding her baby in a sunlit home kitchen"
                fill
                sizes="(max-width: 1024px) 92vw, 540px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Narrative Chapters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-[2rem] bg-ivory-light border border-sand/30 p-8 space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-dark-brown">
              1. The Role of Motherhood &amp; Family Traditions
            </h2>
            <p className="text-sm sm:text-base text-earth/90 leading-relaxed">
              Recipes and preparation practices shared by the founder&rsquo;s
              mother and mother-in-law carried generations of care—roasting,
              blending, and preparing simple, wholesome grains with patience.
            </p>
          </div>

          <div className="rounded-[2rem] bg-ivory-light border border-sand/30 p-8 space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-dark-brown">
              2. The Opportunity for Modern Parents
            </h2>
            <p className="text-sm sm:text-base text-earth/90 leading-relaxed">
              Busy parents balance work, caregiving, and mealtime every day.
              Convenience alone is not enough—parents also want to understand
              ingredients, preparation, allergens, and quality controls.
            </p>
          </div>

          <div className="rounded-[2rem] bg-sage/35 border border-olive/35 p-8 space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-dark-brown">
              3. Why MiniPoshan Was Introduced
            </h2>
            <p className="text-sm sm:text-base text-earth/90 leading-relaxed">
              MiniPoshan is our focused first product range—starting with
              cereal concepts inspired by traditional kitchens, developed with
              documented specifications, independent lab testing, and
              regulatory care.
            </p>
          </div>

          <div className="rounded-[2rem] bg-sage/35 border border-olive/35 p-8 space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-dark-brown">
              4. Vision for the Future
            </h2>
            <p className="text-sm sm:text-base text-earth/90 leading-relaxed">
              Our long-term ambition is to build NawmNawm Foods into a trusted,
              quality-led family food company that grows thoughtfully alongside
              children and parents—always earning trust through process, not
              claims alone.
            </p>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/miniposhan"
            className="inline-flex items-center gap-2 rounded-full bg-dark-brown px-7 py-3.5 text-sm font-medium text-ivory hover:bg-earth transition-colors"
          >
            <span>Meet MiniPoshan</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
