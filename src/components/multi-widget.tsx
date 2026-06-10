import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, MoreHorizontal } from "lucide-react";

/**
 * MultiWidget — a reusable horizontal carousel "widget" shell.
 *
 * Features:
 *  - Embla-driven horizontal carousel with snap-to-start behaviour
 *  - Optional dark "overview" first slide that blurs when the user drills in
 *  - Per-slide sticky chrome: back button, tab title, edit (three-dots) action
 *  - Wide vs narrow slide widths (≈ 2/3 vs ≈ 1/3 of container on desktop)
 *  - Inline (rounded card) or full-page (fills parent height) modes
 *  - Optional hero band (full-bleed background, transparent first slide)
 *  - Touch-aware vertical scrolling that hands off to the page at the edges
 *
 * The component is intentionally data-agnostic. Page-level state (what's
 * currently selected) lives in the caller; pass `slides`, a `hasSelection`
 * flag, and an `onPrev` handler.
 */

/**
 * Desktop slide width, expressed as a fraction of the widget container.
 * Applied at the @[960px] container breakpoint. Mobile is always full width;
 * small tablet (@[640px]) is always 1/2.
 */
export type MultiWidgetSlideSize = "1/4" | "1/3" | "1/2" | "2/3" | "3/4" | "full";

export type MultiWidgetSlide = {
  /** Stable react key for this slide. */
  key: string;
  /** Title rendered in the small tab strip at the top of the slide. */
  tabTitle?: string;
  /** Back arrow shown in the top-left of the slide. */
  onBack?: () => void;
  /** Edit action shown in the top-right (three-dots icon). */
  onEdit?: () => void;
  /** Accessible label for the edit action. */
  editLabel?: string;
  /** Dark variant (used for hero / overview slides). */
  variant?: "default" | "dark";
  /**
   * Desktop slide width (applied at @[960px]). Defaults to "1/3".
   * Mobile is always full width; small tablet (@[640px]) is always 1/2.
   */
  size?: MultiWidgetSlideSize;
  /** Shortcut for `size: "2/3"`. Kept for backward compatibility. */
  wide?: boolean;
  /** Hide this slide on narrow containers (used by the overview slide). */
  hideOnNarrow?: boolean;
  /** Arbitrary react content rendered inside the slide body. */
  content: React.ReactNode;
};

const DESKTOP_SIZE_CLASS: Record<MultiWidgetSlideSize, string> = {
  "1/4": "@[960px]:basis-1/4",
  "1/3": "@[960px]:basis-1/3",
  "1/2": "@[960px]:basis-1/2",
  "2/3": "@[960px]:basis-2/3",
  "3/4": "@[960px]:basis-3/4",
  full: "@[960px]:basis-full",
};

export type MultiWidgetProps = {
  /** Small uppercase eyebrow above the title. */
  eyebrow: string;
  /** Large widget title. */
  title: string;
  /** The slides shown in the carousel, left-to-right. */
  slides: MultiWidgetSlide[];
  /**
   * True when the user has drilled past the first slide. Drives the blur on
   * the overview slide and changes the prev-button behaviour from "scroll one
   * slide back" to "walk one step back in the selection hierarchy".
   */
  hasSelection: boolean;
  /** Walk one step back in the caller-owned selection hierarchy. */
  onPrev: () => void;
  /** Fill the parent's height instead of using the default 440px card. */
  fullHeight?: boolean;
  /**
   * Show / hide the cover slide (the first slide). When true (default), the
   * first slide is shown in the carousel on desktop and — if it has
   * `hideOnNarrow` — automatically rendered as a block above the widget on
   * mobile (unless an explicit `mobileHeader` is provided).
   */
  showCover?: boolean;
  /**
   * When false, the cover slide does NOT auto-render as a block above the
   * widget on mobile. Use when the cover only makes sense on desktop.
   * Defaults to true.
   */
  coverOnMobile?: boolean;
  /**
   * Hero mode — render as a full-bleed band (edge-to-edge background, no
   * outer border-radius). The first slide becomes transparent so the hero
   * background colour shows through it.
   */
  hero?: boolean;
  /** Tailwind class(es) for the hero band background. Defaults to bg-slate-900. */
  heroBg?: string;
  /** Inline style for the hero band (e.g. background image). Merged on top of heroBg. */
  heroStyle?: React.CSSProperties;
  /**
   * Content rendered above the carousel on mobile only. Visually connected
   * to the widget (no gap, shared rounded-top). Overrides the automatic
   * mobile cover block.
   */
  mobileHeader?: React.ReactNode;
  className?: string;
};


function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const onChange = () => setIsMobile(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [breakpoint]);
  return isMobile;
}

export function MultiWidget({
  eyebrow,
  title,
  slides,
  hasSelection,
  onPrev,
  fullHeight = false,
  showCover = true,
  coverOnMobile = true,
  hero = false,
  heroBg = "bg-slate-900",
  heroStyle,
  mobileHeader,
  className,
}: MultiWidgetProps) {
  const isMobile = useIsMobile();

  const coverSlide = showCover ? slides[0] ?? null : null;
  const displaySlides = showCover ? slides : slides.slice(1);
  const autoMobileHeader =
    !mobileHeader && coverOnMobile && coverSlide && coverSlide.hideOnNarrow
      ? coverSlide
      : null;
  const effectiveMobileHeader =
    mobileHeader ??
    (autoMobileHeader ? (
      <div
        className={
          hero
            ? "bg-transparent text-white"
            : autoMobileHeader.variant === "dark"
              ? "bg-slate-900 text-white"
              : "bg-white"
        }
      >
        {autoMobileHeader.content}
      </div>
    ) : null);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "keepSnaps",
    loop: false,
  });
  const userScrollRef = useRef(false);
  const programmaticRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const touchLastYRef = useRef<number | null>(null);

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
  // For drill-OUT we keep the previous slides in the DOM during the animation
  // so the carousel can glide left→right (track moves right, removed detail
  // slide exits to the right, parent slides back into view). Without this
  // buffer the removed slide would disappear instantly and Embla would
  // hard-clamp the snap, killing the animation.
  const slidesLen = displaySlides.length;
  const widthSig = displaySlides
    .map((s) => `${s.hideOnNarrow ? "h" : "v"}:${s.size ?? (s.wide ? "2/3" : "1/3")}`)
    .join("|");
  const [renderedSlides, setRenderedSlides] = useState(displaySlides);
  const prevLenRef = useRef(slidesLen);
  const prevSigRef = useRef(widthSig);
  const latestSlidesRef = useRef(displaySlides);
  latestSlidesRef.current = displaySlides;
  const slideElRefs = useRef<Map<string, HTMLDivElement | null>>(new Map());
  const [exitWidths, setExitWidths] = useState<Record<string, number>>({});

  // Capture the original pixel width of any slide that is about to exit, so
  // we can freeze its inner content at that width while the outer flex-basis
  // animates to 0. Without this, the content reflows / squishes into the
  // shrinking container instead of being clipped by overflow:hidden.
  useLayoutEffect(() => {
    const displayKeys = new Set(displaySlides.map((s) => s.key));
    const additions: Record<string, number> = {};
    for (const s of renderedSlides) {
      if (!displayKeys.has(s.key) && exitWidths[s.key] == null) {
        const el = slideElRefs.current.get(s.key);
        const w = el?.offsetWidth ?? 0;
        if (w > 0) additions[s.key] = w;
      }
    }
    if (Object.keys(additions).length) {
      setExitWidths((prev) => ({ ...prev, ...additions }));
    }
    // Clean up widths for slides that are no longer rendered at all.
    const renderedKeys = new Set(renderedSlides.map((s) => s.key));
    const stale = Object.keys(exitWidths).filter((k) => !renderedKeys.has(k));
    if (stale.length) {
      setExitWidths((prev) => {
        const next = { ...prev };
        for (const k of stale) delete next[k];
        return next;
      });
    }
  }, [renderedSlides, displaySlides, exitWidths]);

  useEffect(() => {
    if (!emblaApi) return;
    const lenChanged = slidesLen !== prevLenRef.current;
    const sigChanged = widthSig !== prevSigRef.current;
    if (!lenChanged && !sigChanged) return;
    const prevLen = prevLenRef.current;
    prevLenRef.current = slidesLen;
    prevSigRef.current = widthSig;
    programmaticRef.current = true;
    userScrollRef.current = false;

    if (lenChanged && slidesLen > prevLen) {
      // Drill in — render new slides, reInit, animate to the new last.
      setRenderedSlides(latestSlidesRef.current);
      const raf = requestAnimationFrame(() => {
        emblaApi.reInit();
        requestAnimationFrame(() => emblaApi.scrollTo(slidesLen - 1));
      });
      const t = setTimeout(() => {
        programmaticRef.current = false;
        userScrollRef.current = false;
      }, 700);
      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(t);
      };
    }

    if (lenChanged && slidesLen < prevLen) {
      // Drill out — keep the previous DOM, animate to the new-last index
      // (which is the parent slide). After Embla settles, swap to the new
      // slides and reInit so snap geometry matches.
      const target = Math.max(0, slidesLen - 1);
      const current = emblaApi.selectedScrollSnap();

      // When the parent slide is already visible (multiple slides fit in the
      // viewport on desktop), Embla won't fire "settle" because there's
      // nothing to scroll. Animate the removed slide out via CSS instead and
      // swap the DOM after the exit animation completes.
      if (current <= target) {
        const t = setTimeout(() => {
          setRenderedSlides(latestSlidesRef.current);
          requestAnimationFrame(() => {
            emblaApi.reInit();
            emblaApi.scrollTo(Math.max(0, latestSlidesRef.current.length - 1), true);
            programmaticRef.current = false;
            userScrollRef.current = false;
          });
        }, 300);
        return () => clearTimeout(t);
      }

      emblaApi.scrollTo(target);
      const onSettle = () => {
        emblaApi.off("settle", onSettle);
        setRenderedSlides(latestSlidesRef.current);
        requestAnimationFrame(() => {
          emblaApi.reInit();
          emblaApi.scrollTo(Math.max(0, latestSlidesRef.current.length - 1), true);
          programmaticRef.current = false;
          userScrollRef.current = false;
        });
      };
      emblaApi.on("settle", onSettle);
      // Safety: in case settle never fires (e.g. already at target),
      // force the swap after a short timeout.
      const t = setTimeout(() => {
        emblaApi.off("settle", onSettle);
        setRenderedSlides(latestSlidesRef.current);
        emblaApi.reInit();
        emblaApi.scrollTo(Math.max(0, latestSlidesRef.current.length - 1), true);
        programmaticRef.current = false;
        userScrollRef.current = false;
      }, 800);
      return () => {
        emblaApi.off("settle", onSettle);
        clearTimeout(t);
      };
    }


    // Width signature changed only (no drill in/out).
    setRenderedSlides(latestSlidesRef.current);
    const keep = emblaApi.selectedScrollSnap();
    const t = setTimeout(() => {
      emblaApi.reInit();
      emblaApi.scrollTo(keep, true);
      programmaticRef.current = false;
      userScrollRef.current = false;
    }, 320);
    return () => clearTimeout(t);
  }, [slidesLen, widthSig, emblaApi]);

  // Re-init when the carousel viewport itself changes width (resizable parents,
  // sidebars opening, etc.). Without this, Embla keeps stale snap positions
  // and slides can appear cut off or unreachable.
  const viewportRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!emblaApi || !viewportRef.current) return;
    if (typeof ResizeObserver === "undefined") return;
    let lastW = viewportRef.current.clientWidth;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width ?? 0;
      if (Math.abs(w - lastW) < 1) return;
      lastW = w;
      const keep = emblaApi.selectedScrollSnap();
      emblaApi.reInit();
      emblaApi.scrollTo(keep, true);
    });
    ro.observe(viewportRef.current);
    return () => ro.disconnect();
  }, [emblaApi]);

  const heroBleed = hero
    ? `relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen ${heroBg} pt-10 pb-0 mb-[-1.5rem]`
    : "";
  const heroInner = hero ? "mx-auto max-w-6xl px-6" : "";

  return (
    <section
      className={`${hero ? "" : "space-y-3"} min-w-0 max-w-full ${hero ? "" : "overflow-hidden"} ${
        fullHeight ? "h-full flex flex-col" : ""
      } ${heroBleed} ${className ?? ""}`}
      style={hero ? heroStyle : undefined}
    >

      <div className={`${heroInner} ${hero ? "" : "space-y-3"}`}>

        {effectiveMobileHeader && (
          <div
            className={
              hero
                ? "md:hidden overflow-hidden"
                : "md:hidden rounded-t-3xl border border-slate-200 border-b-0 overflow-hidden"
            }
          >
            {effectiveMobileHeader}
          </div>
        )}

        <div
          className={`relative overflow-hidden ${
            fullHeight
              ? "flex-1 min-h-0 flex"
              : hero
                ? ""
                : effectiveMobileHeader
                  ? "rounded-b-3xl md:rounded-3xl border border-t-0 md:border-t border-slate-200"
                  : "rounded-3xl border border-slate-200"
          }`}
        >
          <div
            className={`overflow-hidden @container ${fullHeight ? "flex-1 min-w-0" : ""}`}
            ref={(el) => {
              emblaRef(el);
              viewportRef.current = el;
            }}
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
              {(() => {
                const displayKeys = new Set(displaySlides.map((s) => s.key));
                return renderedSlides.map((s, idx) => {
                const desktopSize: MultiWidgetSlideSize = s.size ?? (s.wide ? "2/3" : "1/3");
                const desktopClass = DESKTOP_SIZE_CLASS[desktopSize];
                // Mobile: basis-full (default). Small tablet: 1/2. Desktop: per-slide size.
                const widthClass = s.hideOnNarrow
                  ? `hidden @[640px]:flex @[640px]:basis-1/2 ${desktopClass}`
                  : `flex @[640px]:basis-1/2 ${desktopClass}`;
                const hasHeader = !!(s.onBack || s.onEdit || s.tabTitle);
                const isHero = idx === 0 && !isMobile && showCover;
                const isExiting = !displayKeys.has(s.key);
                return (
                  <div
                    key={s.key}
                    ref={(el) => {
                      slideElRefs.current.set(s.key, el);
                    }}
                    onClick={() => {
                      if (isHero && hasSelection) handlePrev();
                    }}
                    style={
                      isExiting
                        ? { flexBasis: 0, overflow: "hidden" }
                        : isHero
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
                          ? "border-l border-white/15"
                          : "border-l border-slate-200"
                        : ""
                    } ${s.variant === "dark" ? (hero ? "bg-transparent" : "bg-slate-900") : "bg-white"} ${
                      isHero && hasSelection ? "cursor-pointer" : ""
                    } ${isExiting ? "pointer-events-none" : ""}`}
                  >
                    {(() => {
                      // While exiting, freeze the inner content at its captured
                      // pre-exit width so the outer flex-basis collapse clips it
                      // via overflow:hidden instead of reflowing/squishing the
                      // children.
                      const frozenW = isExiting ? exitWidths[s.key] : undefined;
                      const innerStyle: React.CSSProperties | undefined = frozenW
                        ? {
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: frozenW,
                            height: "100%",
                          }
                        : undefined;
                      const innerClass = frozenW
                        ? "flex flex-col animate-slide-out-right"
                        : "contents";
                      return (
                        <div style={innerStyle} className={innerClass}>
                          {hasHeader && (
                            <>
                              {s.onBack && (
                                <button
                                  type="button"
                                  onClick={s.onBack}
                                  aria-label="Back"
                                  className="absolute top-2.5 left-2.5 z-30 h-8 w-8 rounded-full bg-white/95 backdrop-blur border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-900 shadow-sm"
                                >
                                  <ArrowLeft className="h-4 w-4" />
                                </button>
                              )}
                              {s.onEdit && (
                                <button
                                  type="button"
                                  onClick={s.onEdit}
                                  aria-label={s.editLabel ?? "Edit"}
                                  className="absolute top-2.5 right-2.5 z-30 h-8 w-8 rounded-full bg-transparent hover:bg-slate-100 flex items-center justify-center text-slate-900"
                                >
                                  <MoreHorizontal className="h-5 w-5" />
                                </button>
                              )}
                              {s.tabTitle && (
                                <div className="relative flex items-center justify-center px-12 py-2.5 border-b border-slate-200 h-[49px]">
                                  <div
                                    className={`text-[11px] uppercase tracking-[0.16em] font-semibold truncate text-center ${
                                      s.variant === "dark" ? "text-white/70" : "text-slate-600"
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
                    })()}
                  </div>
                );
              });
              })()}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
