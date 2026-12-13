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
import { ArrowRight } from "lucide-react";
import { MiniPoshanPackPlaceholder } from "@/components/brand/MiniPoshanPackPlaceholder";
import { trackEvent } from "@/lib/analytics";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_TOTAL_FRAMES = 147;
const MOBILE_TOTAL_FRAMES = 155;

function getDesktopFrameUrl(index: number): string {
  const frameNumber = String(index + 1).padStart(4, "0");
  return `/Animation/baby-webp/frame_${frameNumber}.webp`;
}

function getMobileFrameUrl(index: number): string {
  const frameNumber = String(index + 1).padStart(4, "0");
  return `/Animation/mobile-crawl-webp/frame_${frameNumber}.webp`;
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

export function CrawlingBabyAndRevealScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const bowlRef = useRef<HTMLDivElement>(null);
  const packRef = useRef<HTMLDivElement>(null);
  const revealHeadingRef = useRef<HTMLDivElement>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef(0);
  const floatFrameRef = useRef(0);
  const targetFrameRef = useRef(0);

  const [isRevealed, setIsRevealed] = useState(false);
  const reducedMotion = useReducedMotion();
  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    getMobileServerSnapshot
  );

  const totalFrames = isMobile ? MOBILE_TOTAL_FRAMES : DESKTOP_TOTAL_FRAMES;

  const babyTrackedRef = useRef(false);
  const revealTrackedRef = useRef(false);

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

      // Cover-fit: anchor bottom on desktop so baby/meadow aren't cropped;
      // center vertically on mobile for portrait video framing
      const scale = Math.max(displayW / sw, displayH / sh);
      const dw = sw * scale;
      const dh = sh * scale;
      const dx = (displayW - dw) / 2;
      const dy = displayW < 768 ? (displayH - dh) / 2 : displayH - dh;

      ctx.globalAlpha = 1;
      ctx.drawImage(img, 0, 0, sw, sh, dx, dy, dw, dh);

      // Sub-frame cross-dissolve so slow gliding never looks stepped or choppy
      if (nextImg && nextImg !== img && frac > 0.01) {
        ctx.globalAlpha = frac;
        ctx.drawImage(nextImg, 0, 0, nextImg.naturalWidth, nextImg.naturalHeight, dx, dy, dw, dh);
      }

      ctx.restore();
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

    // Priority order: frame 0 first, then sparse keyframes (every 8th), then remaining frames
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
      const container = containerRef.current;
      if (!container) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "+=260%",
          pin: true,
          scrub: 1.6,
          anticipatePin: 1,
          onEnter: () => {
            if (!babyTrackedRef.current) {
              babyTrackedRef.current = true;
              trackEvent("baby_scene_view");
            }
          },
          onUpdate: (self) => {
            const p = self.progress;
            const crawlProgress = Math.min(1, p / 0.76);
            targetFrameRef.current = crawlProgress * (activeTotal - 1);

            if (p >= 0.72 && !revealTrackedRef.current) {
              revealTrackedRef.current = true;
              trackEvent("product_reveal_view");
            }
            setIsRevealed(p >= 0.88);
          },
        },
      });

      // Keep timeline progress spanning 0 -> 1 smoothly
      tl.to({}, { duration: 0.76 }, 0);

      // Phase 2 (0.74 -> 1.0): Soft warm veil & MiniPoshan Product Reveal
      tl.fromTo(
        veilRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.22, ease: "power2.out" },
        0.74
      );

      tl.fromTo(
        revealHeadingRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" },
        0.76
      );

      tl.fromTo(
        bowlRef.current,
        { opacity: 0, scale: 0.78, y: 40 },
        { opacity: 1, scale: 1, y: 0, duration: 0.22, ease: "power2.out" },
        0.78
      );

      tl.fromTo(
        packRef.current,
        { opacity: 0, y: 110, scale: 0.75 },
        { opacity: 1, y: 0, scale: 1, duration: 0.24, ease: "power3.out" },
        0.8
      );
    }, containerRef);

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
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center space-y-10">
          <div className="space-y-3">
            <p className="font-hand text-2xl text-earth">
              A little goodness awaits
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-dark-brown">
              Meet MiniPoshan
            </h2>
            <p className="text-base text-earth/85 max-w-xl mx-auto">
              Thoughtfully inspired by traditional family food practices.
            </p>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-10">
            <div className="relative w-72 h-48 rounded-3xl overflow-hidden border-4 border-ivory-light shadow-lg">
              <Image
                src={
                  isMobile
                    ? "/Animation/mobile-crawl-webp/frame_0155.webp"
                    : "/Animation/baby-webp/frame_0147.webp"
                }
                alt="Smiling baby in a flower-filled meadow"
                fill
                className="object-cover"
              />
            </div>
            <Link
              href="/miniposhan"
              onClick={() =>
                trackEvent("product_click", { source: "reduced_motion" })
              }
              className="group transition-transform hover:scale-105"
            >
              <MiniPoshanPackPlaceholder />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="Baby crawling animation and MiniPoshan product reveal"
      className="relative h-screen min-h-[600px] w-full overflow-hidden bg-ivory pt-18 sm:pt-20"
    >
      <h2 className="sr-only">
        Little Tummies on the Move — Meet MiniPoshan
      </h2>

      {/* Crisp Editorial Heading over the upper sky */}
      <div
        className={`pointer-events-none absolute top-22 sm:top-24 inset-x-0 z-10 text-center px-4 transition-opacity duration-300 ${
          isRevealed ? "opacity-0" : "opacity-100"
        }`}
      >
        <p className="font-hand text-2xl sm:text-3xl text-earth">
          Every little step leads to nourishment
        </p>
        <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-dark-brown mt-0.5">
          Little Tummies on the Move
        </h3>
      </div>

      {/* Full-Screen WebP Canvas Scrubber (mobile portrait / desktop landscape) */}
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        style={{ filter: "contrast(1.03) saturate(1.04)" }}
        aria-hidden="true"
      />

      {/* Soft Ivory-Sage Reveal Overlay */}
      <div
        ref={veilRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 bg-gradient-to-b from-ivory/94 via-ivory/90 to-sage/88 backdrop-blur-[2px]"
      />

      {/* Center-Stage MiniPoshan Reveal */}
      <div
        className={`absolute inset-0 z-20 flex flex-col items-center justify-center px-4 pt-16 ${
          isRevealed ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          ref={revealHeadingRef}
          className="opacity-0 text-center max-w-xl mb-6 sm:mb-8"
        >
          <p className="font-hand text-2xl sm:text-3xl text-earth">
            A little goodness awaits
          </p>
          <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-dark-brown mt-1">
            Meet MiniPoshan
          </h3>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
          {/* Handcrafted Cereal Bowl */}
          <div
            ref={bowlRef}
            className="opacity-0 relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-4 border-ivory-light shadow-xl bg-parchment shrink-0"
          >
            <Image
              src="/images/lifestyle/cereal-bowl.jpg"
              alt="Handcrafted ceramic bowl of warm creamy traditional cereal"
              fill
              sizes="160px"
              className="object-cover"
            />
          </div>

          {/* Clickable MiniPoshan Packaging */}
          <div ref={packRef} className="opacity-0 relative">
            {isRevealed ? (
              <Link
                href="/miniposhan"
                onClick={() =>
                  trackEvent("product_click", { source: "homepage_reveal" })
                }
                className="group relative flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-earth rounded-[2rem]"
              >
                <div className="transition-all duration-500 group-hover:scale-105 group-hover:drop-shadow-[0_28px_48px_rgba(198,155,114,0.45)]">
                  <MiniPoshanPackPlaceholder variant="compact" />
                </div>
                <div className="mt-4 flex items-center justify-center gap-2 rounded-full bg-dark-brown px-6 py-3 text-sm font-medium text-ivory shadow-lg transition-all group-hover:bg-earth">
                  <span>Meet MiniPoshan</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ) : (
              <div aria-hidden="true">
                <MiniPoshanPackPlaceholder variant="compact" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
