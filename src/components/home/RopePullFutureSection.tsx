"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, Sparkles } from "lucide-react";
import { FUTURE_PRODUCT_CATEGORIES, type FutureCategory } from "@/data/products";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_TOTAL_FRAMES = 240;
const MOBILE_TOTAL_FRAMES = 148;

function getDesktopFrameUrl(index: number): string {
  const frameNumber = String(index + 1).padStart(4, "0");
  return `/Animation/cart-webp/frame_${frameNumber}.webp`;
}

function getMobileFrameUrl(index: number): string {
  const frameNumber = String(index + 1).padStart(4, "0");
  return `/Animation/mobile-cart-webp/frame_${frameNumber}.webp`;
}

const MOBILE_QUERY = "(max-width: 767px)";
function subscribeMobile(cb: () => void) {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function getMobileSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches;
}
function getMobileServerSnapshot() {
  return false;
}

export function RopePullFutureSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cartOverlayRef = useRef<HTMLDivElement>(null);
  const mobileBoard1Ref = useRef<HTMLButtonElement>(null);
  const mobileBoard2Ref = useRef<HTMLButtonElement>(null);
  const mobileBoard3Ref = useRef<HTMLButtonElement>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef(0);
  const floatFrameRef = useRef(0);
  const targetFrameRef = useRef(0);

  const [cardsReady, setCardsReady] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<FutureCategory | null>(null);
  const reducedMotion = useReducedMotion();
  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    getMobileServerSnapshot
  );

  const totalFrames = isMobile ? MOBILE_TOTAL_FRAMES : DESKTOP_TOTAL_FRAMES;

  const renderFrame = useCallback(
    (floatIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const frameCount = imagesRef.current.length || totalFrames;
      const baseIndex = Math.min(
        frameCount - 1,
        Math.max(0, Math.floor(floatIndex))
      );
      const nextIndex = Math.min(frameCount - 1, baseIndex + 1);
      const frac = Math.min(1, Math.max(0, floatIndex - baseIndex));

      const findLoaded = (idx: number): HTMLImageElement | null => {
        const direct = imagesRef.current[idx];
        if (direct && direct.complete && direct.naturalWidth > 0) return direct;
        for (let offset = 1; offset < frameCount; offset++) {
          const prev = imagesRef.current[idx - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) return prev;
          const next = imagesRef.current[idx + offset];
          if (next && next.complete && next.naturalWidth > 0) return next;
        }
        return null;
      };

      const img = findLoaded(baseIndex);
      if (!img) return;
      const nextImg = nextIndex !== baseIndex ? findLoaded(nextIndex) : null;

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

      const scale = Math.max(displayW / sw, displayH / sh);
      const dw = sw * scale;
      const dh = sh * scale;
      const dx = (displayW - dw) / 2;
      const dy = displayW < 768 ? (displayH - dh) / 2 : displayH - dh * 0.92;

      ctx.globalAlpha = 1;
      ctx.drawImage(img, 0, 0, sw, sh, dx, dy, dw, dh);

      // Sub-frame cross-dissolve for silky-smooth gliding motion
      if (nextImg && nextImg !== img && frac > 0.01) {
        ctx.globalAlpha = frac;
        ctx.drawImage(nextImg, 0, 0, nextImg.naturalWidth, nextImg.naturalHeight, dx, dy, dw, dh);
      }

      ctx.restore();

      // Desktop: align 3 side-by-side buttons pixel-for-pixel over the wooden cart
      if (displayW >= 768 && cartOverlayRef.current) {
        cartOverlayRef.current.style.left = `${dx + dw * 0.415}px`;
        cartOverlayRef.current.style.top = `${dy + dh * 0.238}px`;
        cartOverlayRef.current.style.width = `${dw * 0.445}px`;
        cartOverlayRef.current.style.height = `${dh * 0.235}px`;
      }

      // Mobile: align 3 interactive buttons directly inside the 3 blank white boards
      if (displayW < 768) {
        const positionBoard = (
          el: HTMLButtonElement | null,
          leftPct: number,
          topPct: number,
          widthPct: number,
          heightPct: number,
          rotateDeg: number
        ) => {
          if (!el) return;
          el.style.left = `${dx + dw * leftPct}px`;
          el.style.top = `${dy + dh * topPct}px`;
          el.style.width = `${dw * widthPct}px`;
          el.style.height = `${dh * heightPct}px`;
          el.style.transform = `rotate(${rotateDeg}deg)`;
        };

        // Board 1: front-left tilted signboard (Children's Food)
        positionBoard(mobileBoard1Ref.current, 0.44, 0.325, 0.295, 0.185, -18);
        // Board 2: front-right tilted signboard (Age-Appropriate Snacks)
        positionBoard(mobileBoard2Ref.current, 0.725, 0.325, 0.265, 0.175, 10);
        // Board 3: upper center signboard (Family Nutrition Products)
        positionBoard(mobileBoard3Ref.current, 0.565, 0.23, 0.275, 0.095, 0);
      }
    },
    [totalFrames]
  );

  useEffect(() => {
    if (reducedMotion) return;

    const activeTotal = isMobile ? MOBILE_TOTAL_FRAMES : DESKTOP_TOTAL_FRAMES;
    const getUrl = isMobile ? getMobileFrameUrl : getDesktopFrameUrl;

    let cancelled = false;
    currentFrameRef.current = 0;
    floatFrameRef.current = 0;
    targetFrameRef.current = 0;
    imagesRef.current = new Array(activeTotal).fill(null);

    const queue: number[] = [0];
    for (let step = 8; step < activeTotal; step += 8) queue.push(step);
    for (let i = 1; i < activeTotal; i++) {
      if (i % 8 !== 0) queue.push(i);
    }

    let cursor = 0;
    const CONCURRENCY = 6;

    const loadNext = () => {
      if (cancelled || cursor >= queue.length) return;
      const idx = queue[cursor++];
      const img = new window.Image();
      img.decoding = "async";
      img.src = getUrl(idx);
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[idx] = img;
        if (Math.round(floatFrameRef.current) === idx) {
          renderFrame(floatFrameRef.current);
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

    // Smooth inertia loop: keeps gliding gently to a natural stop after scrolling pauses
    let rafId = 0;
    const tick = () => {
      if (cancelled) return;
      const diff = targetFrameRef.current - floatFrameRef.current;
      if (Math.abs(diff) > 0.008) {
        floatFrameRef.current += diff * 0.08;
        currentFrameRef.current = Math.round(floatFrameRef.current);
        renderFrame(floatFrameRef.current);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const handleResize = () => {
      renderFrame(floatFrameRef.current);
    };
    window.addEventListener("resize", handleResize);

    const ctx = gsap.context(() => {
      const container = sectionRef.current;
      if (!container) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "+=240%",
          pin: true,
          scrub: 1.6,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            const pullProgress = Math.min(1, p / 0.88);
            targetFrameRef.current = pullProgress * (activeTotal - 1);
            setCardsReady(p >= 0.72);
          },
        },
      });

      // Keep timeline progress spanning 0 -> 1 smoothly
      tl.to({}, { duration: 1 }, 0);
    }, sectionRef);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, [reducedMotion, isMobile, renderFrame]);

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
              src={
                isMobile
                  ? "/Animation/mobile-cart-webp/frame_0148.webp"
                  : "/Animation/cart-webp/frame_0240.webp"
              }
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
        <div className="pointer-events-none absolute top-4 sm:top-6 left-4 sm:left-10 z-10 max-w-xs sm:max-w-md">
          <div className="inline-block rounded-2xl bg-ivory/85 backdrop-blur-xs px-4 sm:px-5 py-2.5 sm:py-3 shadow-sm border border-sand/30">
            <p className="font-hand text-lg sm:text-2xl text-earth leading-none">
              Growing with your family
            </p>
            <h2 className="font-serif text-lg sm:text-3xl font-semibold text-dark-brown mt-1 leading-tight">
              Little Steps. A World of Possibilities.
            </h2>
          </div>
        </div>

        {/* Full-Screen WebP Canvas Scrubber (mobile portrait / desktop landscape) */}
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
          aria-hidden="true"
        />

        {/* Desktop Interactive Button Cards aligned directly onto the wooden cart */}
        <div
          ref={cartOverlayRef}
          className={`hidden md:block z-20 transition-all duration-500 ${
            cardsReady
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 translate-y-4 pointer-events-none"
          } absolute`}
        >
          <div className="grid grid-cols-3 gap-2.5 h-full items-stretch">
            {FUTURE_PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className="group text-left rounded-xl bg-ivory-light/98 backdrop-blur-xs border border-sand/60 p-3 sm:p-3.5 shadow-[0_10px_24px_-6px_rgba(73,55,43,0.28)] transition-all duration-200 hover:-translate-y-1.5 hover:bg-white hover:border-earth hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-earth flex flex-col justify-between cursor-pointer overflow-hidden"
              >
                <div>
                  <span className="inline-block rounded-full bg-sage/85 px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-dark-brown mb-1.5">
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

        {/* Mobile Interactive Button Cards placed directly over the 3 white signboards */}
        <div
          className={`md:hidden z-20 transition-opacity duration-500 ${
            cardsReady
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        >
          <button
            ref={mobileBoard1Ref}
            type="button"
            onClick={() => setSelectedCategory(FUTURE_PRODUCT_CATEGORIES[0])}
            className="absolute flex flex-col items-center justify-center text-center px-2 py-1 bg-transparent text-dark-brown active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-earth rounded-sm"
          >
            <span className="inline-block rounded-full bg-sage/85 px-1.5 py-0.5 text-[7px] font-semibold uppercase tracking-wider text-dark-brown mb-1">
              Future
            </span>
            <span className="font-serif text-[12px] font-semibold leading-tight">
              {FUTURE_PRODUCT_CATEGORIES[0].title}
            </span>
            <span className="text-[9px] text-earth mt-1 font-medium">
              Tap &rarr;
            </span>
          </button>

          <button
            ref={mobileBoard2Ref}
            type="button"
            onClick={() => setSelectedCategory(FUTURE_PRODUCT_CATEGORIES[1])}
            className="absolute flex flex-col items-center justify-center text-center px-2 py-1 bg-transparent text-dark-brown active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-earth rounded-sm"
          >
            <span className="inline-block rounded-full bg-sage/85 px-1.5 py-0.5 text-[7px] font-semibold uppercase tracking-wider text-dark-brown mb-1">
              Future
            </span>
            <span className="font-serif text-[11px] font-semibold leading-tight">
              {FUTURE_PRODUCT_CATEGORIES[1].title}
            </span>
            <span className="text-[9px] text-earth mt-1 font-medium">
              Tap &rarr;
            </span>
          </button>

          <button
            ref={mobileBoard3Ref}
            type="button"
            onClick={() => setSelectedCategory(FUTURE_PRODUCT_CATEGORIES[2])}
            className="absolute flex flex-col items-center justify-center text-center px-1.5 py-0.5 bg-transparent text-dark-brown active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-earth rounded-sm"
          >
            <span className="font-serif text-[10px] font-semibold leading-tight">
              {FUTURE_PRODUCT_CATEGORIES[2].title}
            </span>
            <span className="text-[8px] text-earth font-medium">Tap &rarr;</span>
          </button>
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
