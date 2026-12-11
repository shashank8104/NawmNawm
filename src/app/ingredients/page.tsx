import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowRight } from "lucide-react";
import { INGREDIENT_CONCEPTS } from "@/data/ingredients";

export const metadata: Metadata = {
  title: "Ingredients & Transparency",
  description:
    "Explore NawmNawm Foods' commitment to ingredient transparency for MiniPoshan, including concept ingredients and allergen review placeholders.",
};

export default function IngredientsPage() {
  return (
    <div className="bg-ivory pt-28 sm:pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <span className="font-hand text-2xl text-earth">
            Ingredient transparency
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-dark-brown">
            Every Ingredient, Explained Clearly.
          </h1>
          <p className="text-base sm:text-lg text-earth/90 leading-relaxed">
            Parents should be able to understand what goes into a product and
            why it is there. Below is an overview of the ingredients currently
            being evaluated across our two initial MiniPoshan cereal concepts.
          </p>
        </div>

        {/* Compliance Notice */}
        <div className="rounded-2xl bg-parchment/80 border border-sand/45 p-5 sm:p-6 flex items-start gap-3.5 text-sm text-earth">
          <AlertCircle className="h-5 w-5 shrink-0 text-earth mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-dark-brown font-medium">
              Formulation &amp; Label Notice:
            </strong>{" "}
            The final approved ingredient list, exact ratios, and allergen
            declarations will be populated here only after commercial
            formulation lock and laboratory/regulatory sign-off.
          </p>
        </div>

        {/* Ingredient Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {INGREDIENT_CONCEPTS.map((item) => (
            <article
              key={item.id}
              className="rounded-[2rem] bg-ivory-light border border-sand/30 overflow-hidden shadow-sm flex flex-col sm:flex-row"
            >
              <div className="relative sm:w-44 h-52 sm:h-auto shrink-0 bg-parchment">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 92vw, 180px"
                  className="object-cover"
                />
              </div>
              <div className="p-6 space-y-3 flex-1">
                <span className="inline-block rounded-full bg-sage/65 px-3 py-0.5 text-[11px] font-medium text-dark-brown">
                  {item.conceptAssociation}
                </span>
                <h2 className="font-serif text-2xl font-semibold text-dark-brown">
                  {item.name}
                </h2>
                <p className="text-sm text-earth/90 leading-relaxed">
                  {item.description}
                </p>
                <div className="pt-2 border-t border-sand/20 space-y-1.5 text-xs text-earth">
                  <p>
                    <strong className="text-dark-brown">Formulation role:</strong>{" "}
                    {item.purposePlaceholder}
                  </p>
                  <p>
                    <strong className="text-dark-brown">Allergen note:</strong>{" "}
                    {item.allergenNote}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-sand/25">
          <Link
            href="/miniposhan"
            className="text-sm font-medium text-earth hover:text-dark-brown underline underline-offset-4"
          >
            &larr; Back to MiniPoshan
          </Link>
          <Link
            href="/preparation-guide"
            className="inline-flex items-center gap-2 rounded-full bg-dark-brown px-6 py-3 text-sm font-medium text-ivory hover:bg-earth transition-colors"
          >
            <span>View Preparation Guide</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
