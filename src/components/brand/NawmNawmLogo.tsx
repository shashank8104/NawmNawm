import React from "react";

interface NawmNawmLogoProps {
  className?: string;
  compact?: boolean;
}

/**
 * Temporary clearly-labelled typographic brand mark for NawmNawm Foods.
 * Replace the inner SVG/markup with the official company logo file
 * (e.g. /images/brand/nawmnawm-logo.svg) once provided.
 */
export function NawmNawmLogo({
  className = "",
  compact = false,
}: NawmNawmLogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
      aria-label="NawmNawm Foods"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-sage/70 border border-olive/40 text-earth shadow-xs">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            d="M18 28C18 28 10 23 10 15.5C10 11.5 13.5 8 18 8C22.5 8 26 11.5 26 15.5C26 23 18 28 18 28Z"
            stroke="#704F3B"
            strokeWidth="1.6"
            fill="#D9DFC5"
          />
          <path
            d="M18 27V12M18 19C15.5 17 13.8 15.2 13.2 13.5M18 16.5C20.2 15 21.8 13.4 22.5 11.8"
            stroke="#704F3B"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-dark-brown">
          NawmNawm <span className="font-normal text-earth">Foods</span>
        </span>
        {!compact && (
          <span className="text-[10px] tracking-[0.14em] uppercase text-earth/75 mt-0.5">
            Official Logo Placeholder
          </span>
        )}
      </span>
    </span>
  );
}
