import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info, ShieldCheck } from "lucide-react";
import { MiniPoshanPackPlaceholder } from "@/components/brand/MiniPoshanPackPlaceholder";
import {
  BotanicalBranch,
  WildflowerSprig,
} from "@/components/illustrations/StorybookIllustrations";
import { Accordion } from "@/components/ui/Accordion";
import { MINIPOSHAN_CONCEPTS } from "@/data/products";
import { MINIPOSHAN_PRODUCT_FAQS } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Meet MiniPoshan",
  description:
    "Explore MiniPoshan, the first product range from NawmNawm Foods—featuring our initial Rice + Pulses Cereal and Oats-Based Cereal Mix development concepts.",
};

export default function MiniPoshanPage() {
  return (
    <div className="bg-ivory pt-28 sm:pt-32">
      {/* Product Hero */}
      <section className="relative pb-20 overflow-hidden">
        <div className="pointer-events-none absolute top-0 left-0 w-44 opacity-50">
          <BotanicalBranch />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-sage/70 border border-olive/40 px-4 py-1.5 text-xs font-medium text-dark-brown">
                First Product Range — Concept &amp; Validation Stage
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-dark-brown leading-tight">
                Meet MiniPoshan.
              </h1>
              <p className="font-serif text-xl sm:text-2xl text-earth italic">
                Thoughtfully inspired by traditional family food practices.
              </p>
              <p className="text-base text-earth/90 leading-relaxed max-w-xl">
                MiniPoshan is NawmNawm Foods&rsquo; first product range, focused
                on cereal-based food concepts for young children. Built from
                familiar kitchen traditions and guided by documented formulation,
                laboratory testing, and regulatory review.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/ingredients"
                  className="inline-flex items-center gap-2 rounded-full bg-dark-brown px-7 py-3.5 text-sm font-medium text-ivory hover:bg-earth transition-colors"
                >
                  <span>Explore Ingredients</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/preparation-guide"
                  className="inline-flex items-center gap-2 rounded-full bg-ivory-light border border-sand/60 px-7 py-3.5 text-sm font-medium text-dark-brown hover:bg-sage/60 transition-colors"
                >
                  <span>Preparation Guide</span>
                </Link>
              </div>

              <div className="rounded-2xl bg-parchment/75 border border-sand/40 p-4 flex items-start gap-3 text-xs sm:text-sm text-earth">
                <Info className="h-5 w-5 shrink-0 text-earth mt-0.5" />
                <p>
                  MiniPoshan is currently in product validation and laboratory
                  testing. Purchasing, pricing, and checkout remain inactive
                  until all safety, quality, and regulatory clearances are
                  complete.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col sm:flex-row items-center justify-center gap-6 relative">
              <MiniPoshanPackPlaceholder />
              <div className="relative w-52 h-64 rounded-[2rem] overflow-hidden border-4 border-ivory-light shadow-lg shrink-0">
                <Image
                  src="/images/lifestyle/cereal-bowl.jpg"
                  alt="Warm creamy bowl of cereal with a small wooden spoon"
                  fill
                  sizes="220px"
                  className="object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 right-4 w-14 opacity-70"
              >
                <WildflowerSprig />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two Cereal Concepts */}
      <section className="py-20 bg-ivory-light border-y border-sand/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="font-hand text-2xl text-earth">
              The first product chapter
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-dark-brown">
              Initial Cereal Concepts
            </h2>
            <p className="text-sm sm:text-base text-earth/85 leading-relaxed">
              These concepts represent our starting recipes under active
              validation. Final formulations, nutritional panels, age
              suitability, and serving guidance will only be published after
              laboratory and regulatory review.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {MINIPOSHAN_CONCEPTS.map((concept) => (
              <article
                key={concept.id}
                className="rounded-[2rem] bg-ivory border border-sand/35 overflow-hidden shadow-sm flex flex-col"
              >
                <div className="relative h-64 w-full bg-parchment">
                  <Image
                    src={concept.image}
                    alt={concept.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 92vw, 560px"
                    className="object-cover"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-ivory/95 backdrop-blur-xs border border-sand/40 px-3.5 py-1 text-xs font-medium text-dark-brown">
                    {concept.statusLabel}
                  </span>
                </div>

                <div className="p-7 sm:p-8 space-y-6 flex-1 flex flex-col">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-dark-brown">
                      {concept.name}
                    </h3>
                    <p className="text-sm sm:text-base text-earth/90 mt-2 leading-relaxed">
                      {concept.shortDescription}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-parchment/60 p-4 text-xs sm:text-sm text-earth leading-relaxed">
                    <strong className="text-dark-brown font-medium">
                      Development Context:{" "}
                    </strong>
                    {concept.developmentContext}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-earth/80 mb-2">
                        Concept Ingredients
                      </h4>
                      <ul className="space-y-1.5 text-sm text-dark-brown">
                        {concept.conceptIngredients.map((ing) => (
                          <li key={ing} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-olive shrink-0" />
                            <span>{ing}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-earth/80 mb-2">
                        Validation Gates
                      </h4>
                      <ul className="space-y-1.5 text-sm text-earth">
                        {concept.validationFocus.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-olive shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Allergen & Quality Summary */}
      <section className="py-16 bg-sage/30">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-ivory-light border border-sand/35 p-8 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-earth">
                <ShieldCheck className="h-4 w-4 text-olive" />
                <span>Allergen &amp; Quality Transparency</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-dark-brown">
                Clear Information Before Every Spoonful
              </h2>
              <p className="text-sm sm:text-base text-earth/90 leading-relaxed">
                Concepts involving grains, nuts, or seeds require strict
                allergen controls and clear declarations. Complete allergen
                statements, nutritional tables, and validated storage guidelines
                will be published here once approved.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row md:flex-col gap-3">
              <Link
                href="/ingredients"
                className="inline-flex items-center justify-between rounded-2xl bg-ivory border border-sand/40 px-5 py-4 text-sm font-medium text-dark-brown hover:bg-sage/40 transition-colors"
              >
                <span>View Ingredient Transparency</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/preparation-guide"
                className="inline-flex items-center justify-between rounded-2xl bg-ivory border border-sand/40 px-5 py-4 text-sm font-medium text-dark-brown hover:bg-sage/40 transition-colors"
              >
                <span>View Preparation Guide</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product FAQs */}
      <section className="py-20 bg-ivory">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="font-hand text-2xl text-earth">
              Common questions
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-dark-brown">
              MiniPoshan FAQs
            </h2>
          </div>
          <Accordion items={MINIPOSHAN_PRODUCT_FAQS} />
          <div className="text-center pt-2">
            <Link
              href="/faqs"
              className="text-sm font-medium text-earth underline underline-offset-4 hover:text-dark-brown"
            >
              View all FAQs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
