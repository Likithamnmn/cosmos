"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import ParallaxImage from "@/components/ui/ParallaxImage";
import { X } from "lucide-react";

// ---------------------------------------------------------------------------
// Villa photo card — one card, multiple photos cross-fading via arrows / swipe / dots
// ---------------------------------------------------------------------------

const VILLA_IMAGES = [
  { src: "/images/new1.png", alt: "Fortune Cosmos villa — Greek-inspired facade" },
  { src: "/images/new2.png", alt: "Fortune Cosmos villa — living space" },
  { src: "/images/new3.png", alt: "Fortune Cosmos villa — courtyard" },
];

const AUTOPLAY_INTERVAL = 4000;
const FADE_DURATION = 900; // ms — kept in sync with the CSS transition below

const BROCHURE_URL = "/downloads/fortune-cosmos-brochure.pdf";

function triggerBrochureDownload() {
  const link = document.createElement("a");
  link.href = BROCHURE_URL;
  link.download = "";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function BrochureModal({ onClose }) {
  const [formState, setFormState] = useState({ name: "", phone: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(triggerBrochureDownload, 300);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-bg-dark/60 px-pp backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md border border-line-light bg-bg-accent p-l shadow-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center text-text-medium transition hover:text-text-dark"
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div className="py-m text-center">
            <p className="font-display text-h4  text-text-dark">Thank you</p>
            <div className="mx-auto mt-2 h-px w-10 bg-brand" />
            <p className="mt-3 text-body text-text-medium">
              Your brochure download should begin automatically.
            </p>
            <Button
              type="button"
              onClick={triggerBrochureDownload}
              variant="outline"
              size="base"
              className="mt-l"
            >
              Download Again
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <span className="eyebrow text-brand">Villa Brochure</span>
              <h3 className="mt-1 font-display text-h4  text-text-dark">
                Get the Full Brochure
              </h3>
              <p className="mt-2 text-footnote text-text-medium">
                Share your details and we&apos;ll send the complete villa
                brochure straight to your inbox.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <input
                type="text"
                name="name"
                required
                placeholder="Full name"
                value={formState.name}
                onChange={handleChange}
                className="w-full border border-line-light bg-transparent px-4 py-3 text-input text-text-dark placeholder:text-text-medium/70 focus:border-brand focus:outline-none"
              />
              <input
                type="tel"
                name="phone"
                required
                placeholder="Phone number"
                value={formState.phone}
                onChange={handleChange}
                className="w-full border border-line-light bg-transparent px-4 py-3 text-input text-text-dark placeholder:text-text-medium/70 focus:border-brand focus:outline-none"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="Email address"
                value={formState.email}
                onChange={handleChange}
                className="w-full border border-line-light bg-transparent px-4 py-3 text-input text-text-dark placeholder:text-text-medium/70 focus:border-brand focus:outline-none"
              />
            </div>

            <Button type="submit" variant="filled" size="base" className="w-full">
              Get Brochure
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}

function VillaPhotoCard() {
  const [active, setActive] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const dragState = useRef(null);

  const goTo = useCallback((index) => {
    setActive((index + VILLA_IMAGES.length) % VILLA_IMAGES.length);
  }, []);

  // Auto-advance — pauses on hover, drag, or while the brochure modal is open
  useEffect(() => {
    if (isPaused || showForm) return undefined;

    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % VILLA_IMAGES.length);
    }, AUTOPLAY_INTERVAL);

    return () => clearInterval(id);
  }, [isPaused, showForm]);

  const onPointerDown = (e) => {
    dragState.current = { startX: e.clientX, dragging: true };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragState.current?.dragging) return;
    setDragX(e.clientX - dragState.current.startX);
  };

  const endDrag = () => {
    if (!dragState.current?.dragging) return;
    const threshold = 60;
    if (dragX > threshold) goTo(active - 1);
    else if (dragX < -threshold) goTo(active + 1);
    dragState.current = null;
    setDragX(0);
  };

  return (
    <div className="grid gap-y-2xl gap-x-2xl lg:grid-cols-2 lg:items-center">
      {/* IMAGE CARD — photos cross-fade in place, no horizontal slide */}
      <div className="relative mx-auto w-full max-w-xl">
        <div
          className="relative aspect-[4/5] overflow-hidden shadow-xl cursor-grab select-none touch-pan-y active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {VILLA_IMAGES.map((img, index) => (
            <div
              key={img.src}
              aria-hidden={index !== active}
              className="absolute inset-0"
              style={{
                opacity: index === active ? 1 : 0,
                pointerEvents: index === active ? "auto" : "none",
                willChange: "opacity",
                backfaceVisibility: "hidden",
                transition: `opacity ${FADE_DURATION}ms cubic-bezier(0.4, 0, 0.2, 1)`,
              }}
            >
              <ParallaxImage
                src={img.src}
                alt={img.alt}
                className="h-full w-full"
                // Card maxes out at 36rem (max-w-xl); size the request to
                // match rather than the old 32rem, which was under-serving
                // resolution on large screens and reading as blur.
                sizes="(min-width: 1024px) 56rem, 90vw"
                priority={index === 0}
                intensity={90}
                quality={100}
              />
            </div>
          ))}

          {/* Soft gradient veil at the base — grounds the dots/arrows, adds depth */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/25 to-transparent" />

          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {VILLA_IMAGES.map((img, index) => (
              <button
                key={img.src}
                type="button"
                aria-label={`Show photo ${index + 1}`}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => goTo(index)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  index === active ? "w-6 bg-white" : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* TEXT SECTION */}
      <div className="flex flex-col gap-6">
        <h3 className="font-display text-h3  text-text-dark">
          Thoughtfully Crafted Villa Designs
        </h3>
        <p className="text-body text-text-medium max-w-md">
          Discover Premium Villas in Bangalore within Fortune Cosmos, a thoughtfully planned 50-acre premium township where Greek-inspired architecture, expansive open spaces, lush landscapes, and thoughtfully curated amenities come together to create an exceptional lifestyle for modern family living.
        </p>
        <Button
          type="button"
          variant="filled"
          className="self-start mt-2"
          onClick={() => setShowForm(true)}
        >
          Download Brochure
        </Button>
      </div>

      {showForm && <BrochureModal onClose={() => setShowForm(false)} />}
    </div>
  );
}

// ---------------------------------------------------------------------------

export default function IntroSplit() {
  return (
    <Section tone="main" className="pt-xl md:pt-2xl">
      <VillaPhotoCard />
    </Section>
  );
}