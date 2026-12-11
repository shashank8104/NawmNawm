"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, Sparkles } from "lucide-react";
import { FUTURE_PRODUCT_CATEGORIES, type FutureCategory } from "@/data/products";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 240;

function getFrameUrl(index: number): string {
  const frameNumber = String(index + 1).padStart(4, "0");
  return `/Animation/cart-webp/frame_${frameNumber}.webp`;
}

export function RopePullFutureSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cartOverlayRef = useRef<HTMLDivElement>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef(0);

  const [cardsReady, setCardsReady] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<FutureCategory | null>(null);
  const reducedMotion = useReducedMotion();

  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = imagesRef.current[index - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = imagesRef.current[index + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displayW = canvas.clientWidth;
    const displayH = canvas.clientHeight;
    if (displayW === 0 || displayH === 0) return;

    if (
      canvas.width !== Math.round(displayW * dpr) ||
      canvas.height !== Math.round(displayH * dpr)
    ) {
      canvas.width = Math.round(displayW * dpr);
      canvas.height = Math.round(displayH * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.clearRect(0, 0, displayW, displayH);

    const sw = img.naturalWidth;
    const sh = img.naturalHeight;

    // Cover-fit shifted slightly down so the cart cards sit comfortably in view
    const scale = Math.max(displayW / sw, displayH / sh);
    const dw = sw * scale;
    const dh = sh * scale;
    const dx = (displayW - dw) / 2;
    const dy = displayH - dh * 0.92;

    ctx.drawImage(img, 0, 0, sw, sh, dx, dy, dw, dh);
    ctx.restore();

    // Keep the 3 real button cards aligned pixel-for-pixel over the wooden cart
    if (cartOverlayRef.current) {
      const overlayLeft = dx + dw * 0.415;
      const overlayTop = dy + dh * 0.238;
      const overlayWidth = dw * 0.445;
      const overlayHeight = dh * 0.235;

      if (displayW >= 768) {
        cartOverlayRef.current.style.left = `${overlayLeft}px`;
        cartOverlayRef.current.style.top = `${overlayTop}px`;
        cartOverlayRef.current.style.width = `${overlayWidth}px`;
        cartOverlayRef.current.style.height = `${overlayHeight}px`;
      } else {
        cartOverlayRef.current.style.left = "";
        cartOverlayRef.current.style.top = "";
        cartOverlayRef.current.style.width = "";
        cartOverlayRef.current.style.height = "";
      }
    }
  };

  useEffect(() => {
    if (reducedMotion) return;

    let cancelled = false;
    imagesRef.current = new Array(TOTAL_FRAMES).fill(null);

    const queue: number[] = [0];
    for (let step = 8; step < TOTAL_FRAMES; step += 8) queue.push(step);
    for (let i = 1; i < TOTAL_FRAMES; i++) {
      if (i % 8 !== 0) queue.push(i);
    }

    let cursor = 0;
    const CONCURRENCY = 6;

    const loadNext = () => {
      if (cancelled || cursor >= queue.length) return;
      const idx = queue[cursor++];
      const img = new window.Image();
      img.decoding = "async";
      img.src = getFrameUrl(idx);
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[idx] = img;
        if (idx === currentFrameRef.current) {
          renderFrame(idx);
        }
        loadNext();
      };
      img.onerror = () => {
        if (!cancelled) loadNext();
      };
    };

    for (let w = 0; w < CONCURRENCY; w++) {
      loadNext();
    }

    const handleResize = () => {
      renderFrame(currentFrameRef.current);
    };
    window.addEventListener("resize", handleResize);

    const ctx = gsap.context(() => {
      const container = sectionRef.current;
      if (!container) return;

      const frameObj = { frame: 0 };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "+=240%",
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          onUpdate: (self) => {
            setCardsReady(self.progress >= 0.72);
          },
        },
      });

      // Scrub smoothly through all 240 cart-pull WebP frames
      tl.to(
        frameObj,
        {
          frame: TOTAL_FRAMES - 1,
          snap: "frame",
          duration: 0.88,
          ease: "none",
          onUpdate: () => {
            const idx = Math.min(
              TOTAL_FRAMES - 1,
              Math.max(0, Math.round(frameObj.frame))
            );
            if (idx !== currentFrameRef.current) {
              currentFrameRef.current = idx;
              renderFrame(idx);
            }
          },
        },
        0
      );

      // Hold the final frame briefly before unpinning to the next section
      tl.to({}, { duration: 0.12 }, 0.88);
    }, sectionRef);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <section className="relative py-20 bg-ivory overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-hand text-2xl text-earth">
              Growing with your family
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-dark-brown">
              Little Steps. A World of Possibilities.
            </h2>
            <p className="text-base text-earth/85">
              MiniPoshan is just the beginning of our journey. We look forward
              to exploring more thoughtful food ideas for growing families.
            </p>
          </div>

          <div className="relative w-full aspect-video rounded-3xl overflow-hidden border-4 border-ivory-light shadow-lg">
            <Image
              src="/Animation/cart-webp/frame_0240.webp"
              alt="Baby pulling wooden cart with future product possibilities"
              fill
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {FUTURE_PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className="text-left rounded-2xl bg-ivory-light border border-sand/50 p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-earth"
              >
                <span className="inline-block rounded-full bg-sage/75 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-dark-brown mb-2">
                  {cat.statusNote}
                </span>
                <h3 className="font-serif text-lg font-semibold text-dark-brown">
                  {cat.title}
                </h3>
                <p className="text-xs text-earth/85 mt-1 leading-relaxed">
                  {cat.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Baby pulling wooden cart revealing future possibilities"
      className="relative h-screen min-h-[600px] w-full overflow-hidden bg-ivory pt-18 sm:pt-20"
    >
      {/* Shared relative stage so canvas coordinates & card overlay match 1:1 */}
      <div className="relative w-full h-full">
        {/* Top-Left Editorial Heading (stays clear of the cart cards on the right) */}
        <div className="pointer-events-none absolute top-4 sm:top-6 left-4 sm:left-10 z-10 max-w-md">
          <div className="inline-block rounded-2xl bg-ivory/85 backdrop-blur-xs px-5 py-3 shadow-sm border border-sand/30">
            <p className="font-hand text-lg sm:text-2xl text-earth leading-none">
              Growing with your family
            </p>
            <h2 className="font-serif text-xl sm:text-3xl font-semibold text-dark-brown mt-1 leading-tight">
              Little Steps. A World of Possibilities.
            </h2>
          </div>
        </div>

        {/* Full-Screen 240-Frame WebP Canvas Scrubber */}
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
          aria-hidden="true"
        />

        {/* Real Interactive Button Cards overlaid directly onto the wooden cart */}
        <div
          ref={cartOverlayRef}
          className={`z-20 transition-all duration-500 ${
            cardsReady
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 translate-y-4 pointer-events-none"
          } absolute inset-x-4 bottom-6 md:inset-x-auto md:bottom-auto`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 h-full items-stretch">
            {FUTURE_PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className="group text-left rounded-xl bg-ivory-light/98 backdrop-blur-xs border border-sand/60 p-3 sm:p-3.5 shadow-[0_10px_24px_-6px_rgba(73,55,43,0.28)] transition-all duration-200 hover:-translate-y-1.5 hover:bg-white hover:border-earth hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-earth flex flex-col justify-between cursor-pointer overflow-hidden"
              >
                <div>
                  <span className="inline-block rounded-full bg-sage/85 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-dark-brown mb-1.5">
                    Coming in the future
                  </span>
                  <h3 className="font-serif text-sm sm:text-[15px] font-semibold text-dark-brown leading-snug group-hover:text-earth transition-colors">
                    {cat.title}
                  </h3>
                  <p className="hidden xl:block text-[11px] text-earth/90 mt-1 leading-snug line-clamp-2">
                    {cat.description}
                  </p>
                </div>
                <span className="mt-1.5 inline-flex items-center text-[10px] font-medium text-earth/85 group-hover:text-dark-brown">
                  Tap to learn more &rarr;
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Category Detail Modal / Popover when a cart button is clicked */}
      {selectedCategory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-brown/45 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="future-cat-title"
          onClick={() => setSelectedCategory(null)}
        >
          <div
            className="relative w-full max-w-md rounded-[2rem] bg-ivory border-2 border-sand/50 p-7 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCategory(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 rounded-full p-2 text-earth hover:bg-sage/50 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-sage/75 px-3 py-1 text-xs font-medium text-dark-brown">
              <Sparkles className="h-3.5 w-3.5 text-earth" />
              <span>Coming in the future — Exploration Area</span>
            </span>

            <h3
              id="future-cat-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-dark-brown"
            >
              {selectedCategory.title}
            </h3>

            <p className="text-sm sm:text-base text-earth/90 leading-relaxed">
              {selectedCategory.description}
            </p>

            <p className="text-xs text-earth/75 bg-parchment/70 rounded-xl p-3.5 leading-relaxed">
              MiniPoshan is our first focus. This category represents a
              long-term exploration area for growing families and is not a
              confirmed product launch yet.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-dark-brown px-5 py-2.5 text-xs sm:text-sm font-medium text-ivory hover:bg-earth transition-colors"
              >
                Share Feedback With Us
              </Link>
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                className="rounded-full bg-ivory-light border border-sand/50 px-5 py-2.5 text-xs sm:text-sm font-medium text-dark-brown hover:bg-sage/40 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
