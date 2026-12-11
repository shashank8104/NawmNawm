import React from "react";

interface MiniPoshanPackPlaceholderProps {
  className?: string;
  variant?: "pouch" | "compact";
  subtitle?: string;
}

/**
 * Clearly-labelled placeholder for the official MiniPoshan product packaging.
 * Do not replace with AI-generated packaging. Swap in official packaging
 * photography in /public/images/miniposhan/ when supplied.
 */
export function MiniPoshanPackPlaceholder({
  className = "",
  variant = "pouch",
  subtitle = "Official Packaging Asset Pending",
}: MiniPoshanPackPlaceholderProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-between rounded-[2rem] border-2 border-sand/60 bg-gradient-to-b from-ivory-light via-ivory to-sage/45 shadow-[0_24px_60px_-15px_rgba(73,55,43,0.22)] overflow-hidden ${
        variant === "pouch"
          ? "w-64 sm:w-72 md:w-80 h-80 sm:h-96 p-6"
          : "w-52 h-64 p-5"
      } ${className}`}
      role="img"
      aria-label="MiniPoshan official product packaging placeholder"
    >
      {/* Top pouch seal notch */}
      <div className="w-full flex flex-col items-center">
        <div className="w-20 h-1.5 rounded-full bg-sand/40 mb-3" />
        <span className="inline-block rounded-full bg-sage/80 border border-olive/40 px-3 py-0.5 text-[10px] font-medium uppercase tracking-widest text-dark-brown">
          Official Pack Placeholder
        </span>
      </div>

      {/* Center editorial label */}
      <div className="my-auto text-center px-2">
        <p className="font-hand text-xl text-earth mb-1">NawmNawm Foods</p>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-dark-brown">
          MiniPoshan
        </h3>
        <div className="mx-auto my-3 h-px w-16 bg-sand/70" />
        <p className="text-xs text-earth/90 leading-relaxed max-w-[18ch] mx-auto">
          Thoughtfully inspired by traditional family food practices.
        </p>
      </div>

      {/* Subtle botanical bottom motif */}
      <div className="w-full text-center">
        <svg
          viewBox="0 0 180 32"
          fill="none"
          className="w-36 h-7 mx-auto mb-1 opacity-80"
          aria-hidden="true"
        >
          <path
            d="M15 24C45 14 75 26 90 16C105 26 135 14 165 24"
            stroke="#A7B58A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="90" cy="14" r="3.5" fill="#C69B72" />
          <circle cx="62" cy="18" r="2.5" fill="#A7B58A" />
          <circle cx="118" cy="18" r="2.5" fill="#A7B58A" />
        </svg>
        <p className="text-[10px] tracking-wider uppercase text-earth/70">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
