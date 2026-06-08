import React, { useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, MoreHorizontal } from "@/components/icon";
import { useIsMobile } from "@/hooks/use-mobile";

/**
 * MultiWidget — reusable carousel widget shell.
 *
 * Same look, motion and interaction model as the budget category carousel:
 * embla-driven horizontal carousel, optional dark "overview" first slide
 * that blurs when the user drills into a selection, sticky chrome per slide
 * (back / edit / tab title), and animated slide-width transitions.
 *
 * It is intentionally data-agnostic — pass it `slides`, a `hasSelection`
 * flag, and an `onPrev` handler. Page-level state (what's selected) lives in
 * the caller.
 */

export type MultiWidgetSlide = {
  key: string;
  /** Title rendered in the small tab strip at the top of the slide. */
  tabTitle?: string;
  /** Back arrow shown in the top-left of the slide. */
  onBack?: () => void;
  /** Edit action shown in the top-right (three-dots icon). */
  onEdit?: () => void;
  editLabel?: string;
  /** Dark variant (used for hero / overview slides). */
  variant?: "default" | "dark";
  /** Wide slide (≈ 2/3 of the widget on desktop). Default is narrow (≈ 1/3). */
  wide?: boolean;
  /** Hide this slide on narrow containers (used by the overview slide). */
  hideOnNarrow?: boolean;
  content: React.ReactNode;
};

export type MultiWidgetProps = {
  eyebrow: string;
  title: string;
  slides: MultiWidgetSlide[];
  /** True when the user has drilled past the first slide — drives blur + back behaviour. */
  hasSelection: boolean;
  /** Walk one step back in the caller-owned selection hierarchy. */
  onPrev: () => void;
  fullHeight?: boolean;
  /** Show / hide the dark overview slide. */
  showOverview?: boolean;
  /**
   * Hero mode — render as a full-bleed band (edge-to-edge background, no
   * outer border-radius, no bottom gap to the next page section). The first
   * slide becomes transparent so the hero background color shows through it;
   * the white content slides reach the bottom edge of the hero band.
   */
  hero?: boolean;
  /** Tailwind class(es) for the hero band background. Defaults to bg-mint-700. */
  heroBg?: string;
  /**
   * Content rendered above the carousel on mobile only. Visually connected
   * to the widget (no gap, shared rounded-top). Use this to surface the
   * overview / hero info on mobile where the first slide is hidden.
   */
  mobileHeader?: React.ReactNode;
  className?: string;
};

export function MultiWidget({
  eyebrow,
  title,
  slides,
  hasSelection,
  onPrev,
  fullHeight = false,
  showOverview = true,
  hero = false,
  heroBg = "bg-mint-700",
  mobileHeader,
  className,
}: MultiWidgetProps) {
  const isMobile = useIsMobile();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "keepSnaps",
    loop: false,
  });
  const userScrollRef = useRef(false);
  const programmaticRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const touchLastYRef = useRef<number | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const hasSelectionRef = useRef(hasSelection);
  useEffect(() => {
    hasSelectionRef.current = hasSelection;
  }, [hasSelection]);

  const clearOnScrollHome = () => {
    if (!emblaApi || !userScrollRef.current || programmaticRef.current) return;
    const atStart = emblaApi.scrollProgress() <= 0.01 || emblaApi.selectedScrollSnap() === 0;
    if (!atStart) return;
    if (hasSelectionRef.current) onPrev();
    userScrollRef.current = false;
  };

  const handlePrev = () => {
    if (!emblaApi) return;
    if (hasSelectionRef.current) {
      onPrev();
      return;
    }
    if (emblaApi.canScrollPrev()) {
      userScrollRef.current = true;
      emblaApi.scrollPrev();
    }
  };

  const handleContentTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    touchLastYRef.current = touch.clientY;
    userScrollRef.current = true;
  };

  const handleContentTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!isMobile || !touchStartRef.current) return;
    const touch = event.touches[0];
    if (!touch) return;

    const scrollEl = event.currentTarget;
    const start = touchStartRef.current;
    const verticalDistance = Math.abs(touch.clientY - start.y);
    const horizontalDistance = Math.abs(touch.clientX - start.x);
    if (horizontalDistance > verticalDistance) return;

    const lastY = touchLastYRef.current ?? touch.clientY;
    const deltaY = lastY - touch.clientY;
    touchLastYRef.current = touch.clientY;
    if (deltaY === 0) return;

    const maxScrollTop = scrollEl.scrollHeight - scrollEl.clientHeight;
    const atTop = scrollEl.scrollTop <= 1;
    const atBottom = scrollEl.scrollTop >= maxScrollTop - 1;
    const scrollingPastTop = deltaY < 0 && atTop;
    const scrollingPastBottom = deltaY > 0 && atBottom;

    if (scrollingPastTop || scrollingPastBottom) {
      window.scrollBy({ top: deltaY, behavior: "auto" });
      event.preventDefault();
    }
  };

  useEffect(() => {
    if (!emblaApi) return;
    const onSel = () => {
      setCanPrev(emblaApi.canScrollPrev());
      setCanNext(emblaApi.canScrollNext());
      clearOnScrollHome();
    };
    onSel();
    emblaApi.on("select", onSel);
    emblaApi.on("reInit", onSel);
    emblaApi.on("scroll", clearOnScrollHome);
    return () => {
      emblaApi.off("select", onSel);
      emblaApi.off("reInit", onSel);
      emblaApi.off("scroll", clearOnScrollHome);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [emblaApi]);

  // Re-snap when the number / shape of slides changes (drill-in/out).
  const slidesLen = slides.length;
  const widthSig = slides.map((s) => (s.hideOnNarrow ? "h" : s.wide ? "b" : "s")).join("|");
  const prevLenRef = useRef(slidesLen);
  const prevSigRef = useRef(widthSig);
  useEffect(() => {
    if (!emblaApi) return;
    const lenChanged = slidesLen !== prevLenRef.current;
    const sigChanged = widthSig !== prevSigRef.current;
    if (!lenChanged && !sigChanged) return;
    programmaticRef.current = true;
    userScrollRef.current = false;
    if (lenChanged) {
      emblaApi.reInit();
      if (slidesLen > prevLenRef.current) {
        requestAnimationFrame(() => emblaApi.scrollTo(slidesLen - 1));
      }
    } else {
      const keep = emblaApi.selectedScrollSnap();
      setTimeout(() => {
        emblaApi.reInit();
        emblaApi.scrollTo(keep, true);
      }, 320);
    }
    prevLenRef.current = slidesLen;
    prevSigRef.current = widthSig;
    const t = setTimeout(() => {
      programmaticRef.current = false;
      userScrollRef.current = false;
    }, 500);
    return () => clearTimeout(t);
  }, [slidesLen, widthSig, emblaApi]);

  const heroBleed = hero
    ? `relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen ${heroBg} pt-10 pb-0 mb-[-1.5rem]`
    : "";
  const heroInner = hero ? "mx-auto max-w-6xl px-6" : "";

  return (
    <section
      className={`${hero ? "" : "space-y-3"} min-w-0 max-w-full ${hero ? "" : "overflow-hidden"} ${
        fullHeight ? "h-full flex flex-col" : ""
      } ${heroBleed} ${className ?? ""}`}
    >
      <div className={`${heroInner} ${hero ? "space-y-3" : ""}`}>
        <div className="px-1 flex items-end justify-between gap-3">
          <div>
            <div
              className={`text-xs uppercase tracking-[0.18em] font-bold ${
                hero ? "text-cream-50/70" : "text-mint-950/50"
              }`}
            >
              {eyebrow}
            </div>
            <h2
              className={`font-display text-2xl font-bold mt-1 tracking-tight ${
                hero ? "text-cream-50" : ""
              }`}
            >
              {title}
            </h2>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canPrev && !hasSelection}
              aria-label="Forrige"
              className={`h-9 w-9 rounded-full flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed ${
                hero
                  ? "border border-cream-50/30 bg-transparent hover:bg-cream-50/10 text-cream-50"
                  : "border border-cream-300 bg-cream-50 hover:bg-cream-100 text-mint-950"
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canNext}
              aria-label="Næste"
              className={`h-9 w-9 rounded-full flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed ${
                hero
                  ? "border border-cream-50/30 bg-transparent hover:bg-cream-50/10 text-cream-50"
                  : "border border-cream-300 bg-cream-50 hover:bg-cream-100 text-mint-950"
              }`}
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {mobileHeader && (
          <div className="md:hidden rounded-t-3xl border border-cream-300 border-b-0 overflow-hidden">
            {mobileHeader}
          </div>
        )}
        <div
          className={`relative overflow-hidden ${
            fullHeight
              ? "flex-1 min-h-0 flex"
              : hero
                ? "rounded-3xl"
                : mobileHeader
                  ? "rounded-b-3xl md:rounded-3xl border border-t-0 md:border-t border-cream-300"
                  : "rounded-3xl border border-cream-300"
          }`}
        >
          <div
            className={`overflow-hidden @container ${fullHeight ? "flex-1 min-w-0" : ""}`}
            ref={emblaRef}
            onPointerDown={() => {
              userScrollRef.current = true;
            }}
            onTouchStart={() => {
              userScrollRef.current = true;
            }}
            onWheel={() => {
              userScrollRef.current = true;
            }}
          >
            <div className={`flex items-stretch ${fullHeight ? "h-full" : "h-[440px]"}`}>
              {slides.map((s, idx) => {
                const widthClass = s.hideOnNarrow
                  ? "hidden @[640px]:flex @[640px]:basis-1/2 @[960px]:basis-2/3"
                  : s.wide
                    ? "flex @[640px]:basis-1/2 @[960px]:basis-2/3"
                    : "flex @[640px]:basis-1/2 @[960px]:basis-1/3";
                const hasHeader = !!(s.onBack || s.onEdit || s.tabTitle);
                const isHero = idx === 0 && !isMobile && showOverview;
                return (
                  <div
                    key={s.key}
                    onClick={() => {
                      if (isHero && hasSelection) handlePrev();
                    }}
                    style={
                      isHero
                        ? {
                            filter: hasSelection ? "blur(10px)" : "blur(0px)",
                            clipPath: "inset(0)",
                            transition: "filter 300ms ease-out",
                          }
                        : undefined
                    }
                    className={`relative shrink-0 grow-0 h-full flex-col min-w-0 basis-full transition-[flex-basis] duration-300 ease-out ${widthClass} ${
                      idx > 0
                        ? hero
                          ? "border-l border-cream-50/15"
                          : "border-l border-cream-200"
                        : ""
                    } ${s.variant === "dark" ? (hero ? "bg-transparent" : "bg-mint-950") : "bg-white"} ${
                      isHero && hasSelection ? "cursor-pointer" : ""
                    } ${isHero && hasSelection ? "cursor-pointer" : ""}`}
                  >
                    {hasHeader && (
                      <>
                        {s.onBack && (
                          <button
                            type="button"
                            onClick={s.onBack}
                            aria-label="Tilbage"
                            className="absolute top-2.5 left-2.5 z-30 h-8 w-8 rounded-full bg-cream-50/95 backdrop-blur border border-cream-300 hover:bg-cream-100 flex items-center justify-center text-mint-950 shadow-sm"
                          >
                            <ArrowLeft className="h-4 w-4" />
                          </button>
                        )}
                        {s.onEdit && (
                          <button
                            type="button"
                            onClick={s.onEdit}
                            aria-label={s.editLabel ?? "Rediger"}
                            className="absolute top-2.5 right-2.5 z-30 h-8 w-8 rounded-full bg-transparent hover:bg-cream-100 flex items-center justify-center text-mint-950"
                          >
                            <MoreHorizontal className="h-5 w-5" />
                          </button>
                        )}
                        {s.tabTitle && (
                          <div className="relative flex items-center justify-center px-12 py-2.5 border-b border-cream-200 h-[49px]">
                            <div
                              className={`text-[11px] uppercase tracking-[0.16em] font-bold truncate text-center ${
                                s.variant === "dark" ? "text-cream-50/70" : "text-mint-950/60"
                              }`}
                            >
                              {s.tabTitle}
                            </div>
                          </div>
                        )}
                      </>
                    )}
                    <div
                      className="min-w-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-auto"
                      onTouchStart={handleContentTouchStart}
                      onTouchMove={handleContentTouchMove}
                      onTouchEnd={() => {
                        touchStartRef.current = null;
                        touchLastYRef.current = null;
                      }}
                      onTouchCancel={() => {
                        touchStartRef.current = null;
                        touchLastYRef.current = null;
                      }}
                    >
                      {s.content}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
