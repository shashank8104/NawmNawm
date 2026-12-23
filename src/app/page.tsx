import React from "react";
import { NawmNawmLogo } from "@/components/brand/NawmNawmLogo";
import {
  BotanicalBranch,
  ButterflyIllustration,
  MeadowGrassStrip,
  StorybookCloud,
  WildflowerSprig,
} from "@/components/illustrations/StorybookIllustrations";
import { InstagramIcon } from "@/components/ui/SocialIcons";

export default function ComingSoonPage() {
  const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim();
  const instagramHandle =
    process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE?.trim() || "@nawmnawmfoods";

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-ivory paper-grain flex flex-col justify-between">
      {/* Subtle Storybook Botanical Surroundings */}
      <div className="pointer-events-none absolute top-10 left-[6%] w-28 sm:w-40 opacity-65">
        <StorybookCloud />
      </div>
      <div className="pointer-events-none absolute top-16 right-[8%] w-24 sm:w-36 opacity-55 hidden sm:block">
        <StorybookCloud />
      </div>
      <div className="pointer-events-none absolute -top-4 -left-8 w-44 sm:w-60 opacity-70">
        <BotanicalBranch />
      </div>
      <div className="pointer-events-none absolute bottom-8 right-0 w-44 sm:w-60 opacity-65">
        <BotanicalBranch flip />
      </div>

      {/* Top Brand Bar */}
      <header className="relative z-10 mx-auto w-full max-w-5xl px-6 pt-8 sm:pt-10 flex items-center justify-between">
        <NawmNawmLogo />
        <span className="rounded-full bg-sage/70 border border-olive/40 px-4 py-1 text-xs font-medium tracking-wider uppercase text-dark-brown">
          Coming Soon
        </span>
      </header>

      {/* Center Coming Soon Card */}
      <section className="relative z-10 mx-auto max-w-2xl px-6 py-16 text-center space-y-7">
        <div className="flex justify-center" aria-hidden="true">
          <ButterflyIllustration className="w-12 h-10 opacity-85" />
        </div>

        <p className="font-hand text-2xl sm:text-3xl text-earth">
          A thoughtful beginning
        </p>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-dark-brown leading-[1.12]">
          We&rsquo;re Growing{" "}
          <span className="italic font-normal text-earth block sm:inline">
            Something Special.
          </span>
        </h1>

        <p className="text-base sm:text-lg text-earth/90 max-w-xl mx-auto leading-relaxed">
          The NawmNawm Foods website is currently under preparation. We are
          working thoughtfully behind the scenes and will be sharing more soon.
        </p>

        {instagramUrl && (
          <div className="pt-2 flex justify-center">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-dark-brown px-7 py-3.5 text-sm font-medium text-ivory shadow-sm transition-all hover:bg-earth hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-earth"
            >
              <InstagramIcon className="h-4 w-4" />
              <span>Follow {instagramHandle}</span>
            </a>
          </div>
        )}
      </section>

      {/* Minimal Footer */}
      <footer className="relative z-10 pb-8 pt-10 px-6 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto mb-4 w-12 opacity-65"
        >
          <WildflowerSprig />
        </div>
        <p className="text-xs text-earth/80">
          © 2026 NawmNawm Foods. All rights reserved.
        </p>
        <div className="pointer-events-none absolute bottom-0 inset-x-0 opacity-60">
          <MeadowGrassStrip className="w-full h-10" />
        </div>
      </footer>
    </div>
  );
}
