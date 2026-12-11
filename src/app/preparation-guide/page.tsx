import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, Archive, CheckSquare, Utensils } from "lucide-react";

export const metadata: Metadata = {
  title: "Preparation Guide",
  description:
    "Structured preparation guide framework for MiniPoshan. Final preparation, serving, and storage instructions will be published after product validation.",
};

const GUIDE_SECTIONS = [
  {
    step: "01",
    title: "Product Selection",
    icon: CheckSquare,
    content:
      "Once MiniPoshan concepts complete formulation and regulatory clearance, this section will help parents choose between the approved variants based on their child's validated stage.",
  },
  {
    step: "02",
    title: "Preparation Steps",
    icon: Utensils,
    content:
      "Validated water/milk ratios, mixing temperatures, and step-by-step preparation instructions will be populated directly from approved label specifications.",
  },
  {
    step: "03",
    title: "Serving Information",
    icon: Utensils,
    content:
      "Approved serving sizes and consistency guidance will be published here once texture and nutritional assessments are finalised.",
  },
  {
    step: "04",
    title: "Storage Instructions",
    icon: Archive,
    content:
      "Shelf-life, airtight container guidance, and post-opening storage timelines will be added once shelf-life and packaging validation studies are complete.",
  },
  {
    step: "05",
    title: "Important Precautions",
    icon: AlertTriangle,
    content:
      "Always check temperature before feeding, prepare fresh portions for each meal, and follow approved label guidance and your paediatrician's advice.",
  },
];

export default function PreparationGuidePage() {
  return (
    <div className="bg-ivory pt-28 sm:pt-32 pb-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4 max-w-3xl">
          <span className="font-hand text-2xl text-earth">
            Thoughtful preparation
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-dark-brown">
            Preparation Guide
          </h1>
          <p className="text-base sm:text-lg text-earth/90 leading-relaxed">
            Clear, trustworthy preparation guidance matters just as much as the
            ingredients inside the pack. Below is the structured framework that
            will hold our validated, label-approved instructions.
          </p>
        </div>

        <div className="rounded-2xl bg-sage/40 border border-olive/40 p-5 sm:p-6 text-sm text-dark-brown leading-relaxed">
          <strong>Validation Placeholder:</strong> Specific measurements,
          temperatures, age recommendations, and shelf-life durations are
          intentionally omitted until laboratory testing and regulatory label
          review are complete.
        </div>

        <div className="space-y-5">
          {GUIDE_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            return (
              <div
                key={sec.step}
                className="rounded-[1.75rem] bg-ivory-light border border-sand/30 p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-5"
              >
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-serif text-2xl font-semibold text-sand">
                    {sec.step}
                  </span>
                  <div className="h-11 w-11 rounded-2xl bg-parchment flex items-center justify-center text-dark-brown">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-dark-brown">
                    {sec.title}
                  </h2>
                  <p className="text-sm sm:text-base text-earth/90 leading-relaxed">
                    {sec.content}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-4 flex flex-wrap gap-4">
          <Link
            href="/miniposhan"
            className="rounded-full bg-dark-brown px-6 py-3 text-sm font-medium text-ivory hover:bg-earth transition-colors"
          >
            Back to MiniPoshan
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-ivory-light border border-sand/60 px-6 py-3 text-sm font-medium text-dark-brown hover:bg-sage/50 transition-colors"
          >
            Ask a Question
          </Link>
        </div>
      </div>
    </div>
  );
}
