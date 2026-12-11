import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Eye,
  Factory,
  FlaskConical,
  Heart,
  MessageSquareHeart,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Philosophy",
  description:
    "Discover how NawmNawm Foods respects family food traditions while upholding documented product development, transparency, and responsible manufacturing.",
};

const PILLARS = [
  {
    title: "Respecting Family Food Traditions",
    description:
      "Traditional recipes carry generations of lived care. We start with familiar pantry ingredients and gentle preparation practices rather than chasing novelty.",
    icon: Heart,
  },
  {
    title: "Thoughtful Product Development",
    description:
      "A home recipe is a starting point, not a finished commercial product. We invest in documented specifications, sensory checks, and process control.",
    icon: FlaskConical,
  },
  {
    title: "Transparency Above All",
    description:
      "Parents deserve plain-spoken answers about ingredients, allergens, testing, and preparation—without inflated marketing promises.",
    icon: Eye,
  },
  {
    title: "Product Quality as a Gate",
    description:
      "Independent laboratory testing, regulatory classification, and shelf-life validation act as strict go/no-go gates before any launch.",
    icon: ShieldCheck,
  },
  {
    title: "Responsible Manufacturing Partnerships",
    description:
      "NawmNawm Foods retains ownership of recipes, specifications, and quality acceptance criteria while partnering with qualified, compliant facilities.",
    icon: Factory,
  },
  {
    title: "Listening to Parents",
    description:
      "Parent feedback shapes how we refine textures, clarity of instructions, and future family-friendly food ideas.",
    icon: MessageSquareHeart,
  },
];

export default function OurPhilosophyPage() {
  return (
    <div className="bg-ivory pt-28 sm:pt-32 pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="font-hand text-2xl text-earth">
              Our food philosophy
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-dark-brown leading-tight">
              Earned Trust, One Careful Decision at a Time.
            </h1>
            <p className="text-base sm:text-lg text-earth/90 leading-relaxed">
              NawmNawm Foods is built on a simple principle: build with care,
              communicate honestly, and earn parents&rsquo; trust through the
              product and the process—not through claims alone.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2.25rem] border-4 border-ivory-light shadow-xl aspect-[4/3] bg-parchment">
              <Image
                src="/images/lifestyle/mother-feeding-baby.jpg"
                alt="Mother gently feeding her smiling baby with a small wooden spoon"
                fill
                sizes="(max-width: 1024px) 92vw, 540px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-[1.75rem] bg-ivory-light border border-sand/30 p-7 space-y-3"
              >
                <div className="h-11 w-11 rounded-2xl bg-sage/60 flex items-center justify-center text-dark-brown">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-serif text-xl font-semibold text-dark-brown">
                  {pillar.title}
                </h2>
                <p className="text-sm text-earth/90 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-4">
          <Link
            href="/miniposhan"
            className="inline-flex items-center gap-2 rounded-full bg-dark-brown px-7 py-3.5 text-sm font-medium text-ivory hover:bg-earth transition-colors"
          >
            <span>Explore MiniPoshan</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
