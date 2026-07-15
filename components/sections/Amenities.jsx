"use client";

import Image from "next/image";
import { useEffect, useRef, useCallback, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Building2,
  Store,
  HeartHandshake,
  Footprints,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { AMENITIES_GALLERY } from "@/data/amenities";

gsap.registerPlugin(ScrollTrigger);

// Icon fallback for amenities with no matching photo.
const ICON_MAP = {
  Philos: Building2,
  "Helios & Agora": Store,
  "Sandhya Jyoti": HeartHandshake,
  "Jogging Track": Footprints,
  "Estate Care": ShieldCheck,
};
const getIconFor = (name) => ICON_MAP[name] || Sparkles;

// Mobile switches to a simple flat carousel below this width (matches
// Tailwind's `md` breakpoint used throughout this component's classNames).
const MOBILE_BREAKPOINT = 768;

// ---------------------------------------------------------------------
// Responsive sizing for the circular gallery. Cards are smaller than the
// old fan layout since they now sit in 3D space around a rotating ring.
// ---------------------------------------------------------------------
function getCardDimensions(width) {
  if (width < 480) return { w: 9, h: 12 };
  if (width < 640) return { w: 11, h: 15 };
  if (width < 768) return { w: 13, h: 17 };
  if (width < 1024) return { w: 16, h: 21 };
  return { w: 19, h: 25 };
}

function getRadius(width) {
  if (width < 480) return 200;
  if (width < 640) return 260;
  if (width < 768) return 320;
  if (width < 1024) return 420;
  return 560;
}

function getContainerHeight(width) {
  if (width < 480) return "20rem";
  if (width < 640) return "24rem";
  if (width < 768) return "28rem";
  if (width < 1024) return "30rem";
  return "36rem";
}

// ---------------------------------------------------------------------
// Shared card body — used by both the desktop 3D ring and the mobile
// carousel so image/icon fallback + text styling stay in sync.
// ---------------------------------------------------------------------
function CardBody({ item, index }) {
  return (
    <div className="relative w-full h-full overflow-hidden border border-divider bg-ink shadow-[0_8px_40px_rgba(18,18,18,0.35)] transition-colors duration-500 group-hover:border-[#B8EB86]/50">
      <div className="absolute inset-0">
        {item.image ? (
          <>
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/10 group-hover:from-ink/80 group-hover:via-ink/30 transition-all duration-700" />
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-ink via-ink to-accent/10">
            {(() => {
              const Icon = getIconFor(item.name);
              return (
                <Icon
                  size={56}
                  strokeWidth={1}
                  className="text-accent/30 group-hover:text-accent/45 transition-colors duration-500"
                />
              );
            })()}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/50 to-transparent" />
          </div>
        )}
      </div>

      <div className="relative z-10 flex flex-col justify-end h-full p-4 sm:p-6">
        <span className="label-text !text-[10px] !tracking-[0.25em] text-surface/40 group-hover:text-surface/60 transition-colors duration-500 mb-3">
          {String(index + 1).padStart(2, "0")}
        </span>

        <h3 className="font-display italic font-light text-xl sm:text-2xl leading-snug text-[#B8EB86]">
          {item.name}
        </h3>

        <p className="mt-2 text-xs sm:text-sm font-sans font-light leading-relaxed text-white/85 group-hover:text-white transition-colors duration-500">
          {item.desc}
        </p>
      </div>
    </div>
  );
}

export default function Amenities() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const containerRef = useRef(null);
  const cardRefs = useRef([]);

  const totalCards = AMENITIES_GALLERY.length;
  const anglePerItem = 360 / totalCards;

  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [activeIndex, setActiveIndex] = useState(null);
  const touchStartX = useRef(null);

  const [rotation, setRotation] = useState(0);
  const [dims, setDims] = useState(() => ({
    w: 19,
    h: 25,
    radius: 560,
    height: "36rem",
  }));

  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef(null);
  const animationFrameRef = useRef(null);

  // Mobile carousel state (independent of the desktop ring's rotation)
  const [mobileIndex, setMobileIndex] = useState(0);
  const mobileTouchStartX = useRef(null);

  useEffect(() => setMounted(true), []);

  // ---- Heading entrance (kept from the original fan layout) ----
  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    if (!section || !heading) return;

    gsap.set(heading, { opacity: 0, x: 80, filter: "blur(8px)" });
    gsap.set(containerRef.current, { opacity: 0, scale: 0.94 });

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top 75%",
      once: true,
      onEnter: () => {
        gsap.to(heading, {
          opacity: 1,
          x: 0,
          filter: "blur(0px)",
          duration: 1.1,
          ease: "power3.out",
        });
        gsap.to(containerRef.current, {
          opacity: 1,
          scale: 1,
          duration: 1,
          delay: 0.2,
          ease: "power3.out",
        });
      },
    });

    return () => trigger.kill();
  }, []);

  // ---- Responsive dimensions + mobile/desktop switch ----
  useEffect(() => {
    const applyDims = () => {
      const width = window.innerWidth;
      const { w, h } = getCardDimensions(width);
      setDims({
        w,
        h,
        radius: getRadius(width),
        height: getContainerHeight(width),
      });
      setIsMobile(width < MOBILE_BREAKPOINT);
    };
    applyDims();
    window.addEventListener("resize", applyDims);
    return () => window.removeEventListener("resize", applyDims);
  }, []);

  // ---- Circular gallery rotation: scroll-driven + idle auto-rotate ----
  // Skipped entirely on mobile, which uses the flat carousel instead.
  useEffect(() => {
    if (isMobile) return undefined;

    const handleScroll = () => {
      isScrollingRef.current = true;
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);

      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress =
        scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
      setRotation(scrollProgress * 360);

      scrollTimeoutRef.current = setTimeout(() => {
        isScrollingRef.current = false;
      }, 150);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    const autoRotate = () => {
      if (!isScrollingRef.current) {
        setRotation((prev) => prev + 0.02);
      }
      animationFrameRef.current = requestAnimationFrame(autoRotate);
    };
    animationFrameRef.current = requestAnimationFrame(autoRotate);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      if (animationFrameRef.current)
        cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isMobile]);

  // ---- Modal navigation (unchanged from the original) ----
  const goToNext = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i + 1) % totalCards));
  }, [totalCards]);

  const goToPrevious = useCallback(() => {
    setActiveIndex((i) =>
      i === null ? null : (i - 1 + totalCards) % totalCards
    );
  }, [totalCards]);

  useEffect(() => {
    document.body.style.overflow = activeIndex !== null ? "hidden" : "";
    if (activeIndex === null) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") goToNext();
      if (e.key === "ArrowLeft") goToPrevious();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, goToNext, goToPrevious]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const SWIPE_THRESHOLD = 50;
    if (deltaX > SWIPE_THRESHOLD) goToPrevious();
    else if (deltaX < -SWIPE_THRESHOLD) goToNext();
    touchStartX.current = null;
  };

  // ---- Manual ring rotation via arrow buttons (desktop) ----
  // Left arrow should bring the NEXT card in from the right, so it steps
  // rotation in the opposite direction from the right arrow.
  const rotateRingLeft = useCallback(() => {
    setRotation((r) => r + anglePerItem);
  }, [anglePerItem]);

  const rotateRingRight = useCallback(() => {
    setRotation((r) => r - anglePerItem);
  }, [anglePerItem]);

  // ---- Mobile carousel navigation ----
  const mobileNext = useCallback(() => {
    setMobileIndex((i) => (i + 1) % totalCards);
  }, [totalCards]);

  const mobilePrev = useCallback(() => {
    setMobileIndex((i) => (i - 1 + totalCards) % totalCards);
  }, [totalCards]);

  const handleMobileTouchStart = (e) => {
    mobileTouchStartX.current = e.touches[0].clientX;
  };

  const handleMobileTouchEnd = (e) => {
    if (mobileTouchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - mobileTouchStartX.current;
    const SWIPE_THRESHOLD = 40;
    if (deltaX > SWIPE_THRESHOLD) mobilePrev();
    else if (deltaX < -SWIPE_THRESHOLD) mobileNext();
    mobileTouchStartX.current = null;
  };

  const activeItem = activeIndex !== null ? AMENITIES_GALLERY[activeIndex] : null;

  return (
    <section
      id="amenities"
      ref={sectionRef}
      className="bg-canvas py-24 md:py-32 border-t border-divider overflow-hidden"
    >
      <div className="container-px max-w-content mx-auto">
        {/* Header -- matches site typography: eyebrow + font-display heading */}
        <div className="mb-16 md:mb-24 text-center overflow-hidden">
          <Reveal>
            <span className="eyebrow">Amenities</span>
          </Reveal>
          <h2
            ref={headingRef}
            className="mt-4 font-display text-ink text-section-md md:text-section leading-[1.1] tracking-[-1.5px] will-change-transform"
          >
            <span className="block italic font-normal">Life</span>
            <span className="block">
              <span className="text-[#B8EB86] font-semibold">Beyond</span>{" "}
              <span className="text-muted italic font-normal">Home</span>
            </span>
          </h2>
        </div>

        {!mounted ? (
          // Reserve space so nothing jumps once we know mobile vs desktop.
          <div style={{ height: dims.height }} />
        ) : isMobile ? (
          /* -------------------------------------------------------------
             Mobile: simple flat carousel, one card at a time, swipe +
             arrows + dots. No 3D transforms.
          ------------------------------------------------------------- */
          <div className="relative">
            <div
              className="overflow-hidden"
              style={{ height: dims.height }}
              onTouchStart={handleMobileTouchStart}
              onTouchEnd={handleMobileTouchEnd}
            >
              <div
                className="flex h-full transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${mobileIndex * 100}%)` }}
              >
                {AMENITIES_GALLERY.map((item, i) => (
                  <div
                    key={item.name}
                    className="w-full flex-shrink-0 h-full px-1 group cursor-pointer"
                    onClick={() => setActiveIndex(i)}
                  >
                    <CardBody item={item} index={i} />
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={mobilePrev}
              aria-label="Previous amenity"
              className="absolute top-1/2 left-2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-divider bg-ink/60 text-surface/70 backdrop-blur-sm transition-colors hover:text-surface hover:border-[#B8EB86]/50"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              onClick={mobileNext}
              aria-label="Next amenity"
              className="absolute top-1/2 right-2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-divider bg-ink/60 text-surface/70 backdrop-blur-sm transition-colors hover:text-surface hover:border-[#B8EB86]/50"
            >
              <ChevronRight size={18} />
            </button>

            <div className="mt-4 flex items-center justify-center gap-1.5">
              {AMENITIES_GALLERY.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setMobileIndex(i)}
                  aria-label={`Go to ${AMENITIES_GALLERY[i].name}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === mobileIndex
                      ? "w-5 bg-[#B8EB86]"
                      : "w-1.5 bg-surface/25 hover:bg-surface/40"
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          /* -------------------------------------------------------------
             Desktop / tablet: 3D rotating ring.
          ------------------------------------------------------------- */
          <div className="relative">
            <button
              type="button"
              onClick={rotateRingLeft}
              aria-label="Rotate gallery left"
              className="absolute top-1/2 left-10 sm:left-20 -translate-y-1/2 z-30 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-divider bg-ink/60 text-surface/70 backdrop-blur-sm transition-colors hover:text-surface hover:border-[#B8EB86]/50"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              type="button"
              onClick={rotateRingRight}
              aria-label="Rotate gallery right"
              className="absolute top-1/2 right-10 sm:right-20 -translate-y-1/2 z-30 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-divider bg-ink/60 text-surface/70 backdrop-blur-sm transition-colors hover:text-surface hover:border-[#B8EB86]/50"
            >
              <ChevronRight size={22} />
            </button>

            <div
              ref={containerRef}
              role="region"
              aria-label="Amenities circular gallery"
              className="relative w-full flex items-center justify-center"
              style={{ height: dims.height, perspective: "2000px" }}
            >
              <div
                className="relative w-full h-full"
                style={{
                  transform: `rotateY(${rotation}deg)`,
                  transformStyle: "preserve-3d",
                }}
              >
                {AMENITIES_GALLERY.map((item, i) => {
                  const itemAngle = i * anglePerItem;
                  const totalRotation = rotation % 360;
                  const relativeAngle =
                    (itemAngle + totalRotation + 360) % 360;
                  const normalizedAngle =
                    relativeAngle > 180 ? 360 - relativeAngle : relativeAngle;
                  const opacity = Math.max(0, 1 - normalizedAngle / 100);
                  const facingAway = normalizedAngle > 90;

                  return (
                    <div
                      key={item.name}
                      ref={(el) => {
                        cardRefs.current[i] = el;
                      }}
                      onClick={() => setActiveIndex(i)}
                      className="fan-card group absolute cursor-pointer"
                      style={{
                        width: `${dims.w}rem`,
                        height: `${dims.h}rem`,
                        left: "50%",
                        top: "50%",
                        marginLeft: `-${dims.w / 2}rem`,
                        marginTop: `-${dims.h / 2}rem`,
                        transform: `rotateY(${itemAngle}deg) translateZ(${dims.radius}px)`,
                        opacity,
                        // The fix: without this, cards past 90° show their
                        // mirrored backside bleeding through the front of
                        // the ring instead of disappearing.
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        pointerEvents: facingAway ? "none" : "auto",
                        transition: "opacity 0.3s linear",
                      }}
                    >
                      <CardBody item={item} index={i} />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Pop-out image overlay with prev/next navigation (unchanged) */}
      {activeItem && (
        <div
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/85 backdrop-blur-sm px-4 animate-[fadeIn_0.3s_ease-out]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative w-full max-w-3xl animate-[popIn_0.35s_cubic-bezier(0.25,0.1,0.25,1)]"
          >
            <button
              onClick={() => setActiveIndex(null)}
              className="absolute -top-10 right-0 text-surface/60 hover:text-surface transition-colors"
              aria-label="Close"
            >
              <X size={22} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                goToPrevious();
              }}
              className="absolute top-1/2 -left-4 sm:-left-14 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-surface/10 bg-ink/50 text-surface/70 backdrop-blur-sm transition-colors hover:text-surface hover:border-accent/40"
              aria-label="Previous amenity"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              className="absolute top-1/2 -right-4 sm:-right-14 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-surface/10 bg-ink/50 text-surface/70 backdrop-blur-sm transition-colors hover:text-surface hover:border-accent/40"
              aria-label="Next amenity"
            >
              <ChevronRight size={20} />
            </button>

            <div className="relative h-[70vh] w-full overflow-hidden border border-surface/10 bg-ink">
              {activeItem.image ? (
                <>
                  <Image
                    key={activeItem.image}
                    src={activeItem.image}
                    alt={activeItem.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                </>
              ) : (
                (() => {
                  const Icon = getIconFor(activeItem.name);
                  return (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-ink via-ink to-accent/10">
                      <Icon size={120} strokeWidth={0.75} className="text-accent/25" />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                    </div>
                  );
                })()
              )}

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <span className="label-text !text-[10px] !tracking-[0.3em] text-surface/40">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(AMENITIES_GALLERY.length).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display italic font-light text-3xl sm:text-4xl text-[#B8EB86] leading-snug">
                  {activeItem.name}
                </h3>
                <p className="mt-2 max-w-md text-sm font-sans font-light leading-relaxed text-white/85">
                  {activeItem.desc}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-1.5">
              {AMENITIES_GALLERY.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex(i);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? "w-5 bg-[#B8EB86]"
                      : "w-1.5 bg-surface/25 hover:bg-surface/40"
                  }`}
                  aria-label={`Go to ${AMENITIES_GALLERY[i].name}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes popIn {
          from {
            opacity: 0;
            transform: scale(0.92);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
}