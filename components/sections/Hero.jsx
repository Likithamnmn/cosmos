"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";

const HERO_IMAGES = [
  { src: "/images/hero-image-1.png", alt: "Aravalle Estates — estate exterior" },
  { src: "/images/hero-image-2.png", alt: "Aravalle Estates — vineyard grounds" },
];

// How long each image stays fully visible before the next one crossfades in.
const SLIDE_DURATION_MS = 6000;
// How long the crossfade itself takes.
const CROSSFADE_MS = 1200;

// Delay before the copy block starts its bottom-to-top fade-in.
const COPY_REVEAL_DELAY_MS = 300;
// Delay before the enquiry form fades in — long enough that it reads as a
// considered reveal rather than something demanding attention on load, and
// staged after the copy so the two reveals don't compete.
const FORM_REVEAL_DELAY_MS = 1000;

// Shared bottom-to-top fade transition, staggered per element via `delayMs`.
function revealStyle(visible, delayMs = 0) {
  return {
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(28px)",
    transitionProperty: "opacity, transform",
    transitionDuration: "900ms",
    transitionTimingFunction: "var(--ease-signature)",
    transitionDelay: `${delayMs}ms`,
  };
}

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copyVisible, setCopyVisible] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [formState, setFormState] = useState({ name: "", phone: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  // Background crossfade slideshow. Skips entirely (stays on the first
  // image) when the person prefers reduced motion.
  useEffect(() => {
    if (HERO_IMAGES.length < 2) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const id = setInterval(() => {
      setActiveIndex((current) => (current + 1) % HERO_IMAGES.length);
    }, SLIDE_DURATION_MS);

    return () => clearInterval(id);
  }, []);

  // Fade the heading/copy block in, bottom to top, shortly after mount.
  useEffect(() => {
    const id = setTimeout(() => setCopyVisible(true), COPY_REVEAL_DELAY_MS);
    return () => clearTimeout(id);
  }, []);

  // Fade the enquiry form in after a deliberate pause.
  useEffect(() => {
    const id = setTimeout(() => setFormVisible(true), FORM_REVEAL_DELAY_MS);
    return () => clearTimeout(id);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Wire this up to your enquiry endpoint / lead capture service.
    setSubmitted(true);
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background crossfade slideshow */}
      <div className="absolute inset-0">
        {HERO_IMAGES.map((image, index) => (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover transition-opacity"
            style={{
              opacity: index === activeIndex ? 1 : 0,
              transitionDuration: `${CROSSFADE_MS}ms`,
              transitionTimingFunction: "var(--ease-signature)",
            }}
          />
        ))}
      </div>

      {/* Warm dark scrim, heavier toward the bottom where a real photo's
          shadows would naturally sit, plus a light overall tint so the
          copy and form read cleanly no matter what's behind them. */}
      <div className="pointer-events-none absolute inset-0 bg-bg-dark/25" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-dark/80 via-bg-dark/25 to-transparent" />

      {/* Content row: copy on the left, enquiry form on the right */}
      <div className="hero-copy absolute inset-0 z-10 flex items-center px-pp">
        <div className="mx-auto flex w-full max-w-container flex-col items-center justify-between gap-12 lg:flex-row lg:items-center">
          {/* Left: heading, description, CTA — each fades up on its own
              stagger so the block reads as a considered reveal rather than
              a single flat pop-in. */}
          <div className="max-w-xl text-center text-text-light lg:text-left">
            <span
              className="eyebrow text-brand-invert inline-block"
              style={revealStyle(copyVisible, 0)}
            >
              Fortune Cosmos — Luxury Villas in Bangalore
            </span>
            <h1
              className="mt-xs text-h1 font-display text-text-light"
              style={revealStyle(copyVisible, 120)}
            >
              Where Every Moment Feels Like Home
            </h1>
            <p
              className="mt-m max-w-xl text-intro text-text-light/85"
              style={revealStyle(copyVisible, 240)}
            >
              Discover a thoughtfully crafted Luxury Township in Bangalore, where open green spaces, contemporary living.
            </p>
            <div
              className="mt-m flex flex-wrap items-center justify-center gap-6 lg:justify-start"
              style={revealStyle(copyVisible, 360)}
            >
              <Button
                href="/contact"
                variant="invert"
                size="large"
                className="mt-8 sm:mt-8 inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 border border-surface text-surface text-label uppercase font-sans font-semibold transition-colors duration-300 hover:bg-surface hover:text-ink"
              >
                Book a Private Tour
              </Button>
            </div>
          </div>

          {/* Right: enquiry form — a quiet, considered reveal, styled to
              feel like a printed invitation card rather than a web form */}
          <div
            className="w-full max-w-sm shrink-0 border border-brand-invert/30 bg-bg-dark/50 p-l shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md transition-all"
            style={{
              opacity: formVisible ? 1 : 0,
              transform: formVisible ? "translateY(0)" : "translateY(20px)",
              transitionDuration: "1100ms",
              transitionTimingFunction: "var(--ease-signature)",
              pointerEvents: formVisible ? "auto" : "none",
            }}
          >
            {submitted ? (
              <div className="py-l text-center text-text-light">
                <p className="font-display text-h5 ">Thank you</p>
                <div className="mx-auto mt-xs h-px w-10 bg-brand-invert/50" />
                <p className="mt-s text-body text-text-light/80">
                  Our team will reach out to schedule your private tour
                  shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <p className="font-display text-h5 text-text-light">
                    Private Enquiry
                  </p>
                  <div className="mt-2 h-px w-10 bg-brand-invert/50" />
                  <p className="mt-3 text-body text-text-light/70">
                    Share your details and our advisors will arrange a
                    private viewing at your convenience.
                  </p>
                </div>

                <div className="flex flex-col gap-5">
                  <label className="flex flex-col gap-2">
                    <span className="eyebrow text-brand-invert/80">
                      Full Name
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      className="w-full border-0 border-b border-text-light/25 bg-transparent px-0 py-2 text-body text-text-light placeholder:text-text-light/40 focus:border-brand-invert focus:outline-none"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="eyebrow text-brand-invert/80">
                      Phone Number
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formState.phone}
                      onChange={handleChange}
                      className="w-full border-0 border-b border-text-light/25 bg-transparent px-0 py-2 text-body text-text-light placeholder:text-text-light/40 focus:border-brand-invert focus:outline-none"
                      placeholder="+91 00000 00000"
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="eyebrow text-brand-invert/80">
                      Email Address
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      className="w-full border-0 border-b border-text-light/25 bg-transparent px-0 py-2 text-body text-text-light placeholder:text-text-light/40 focus:border-brand-invert focus:outline-none"
                      placeholder="you@email.com"
                    />
                  </label>
                </div>

                <Button
                  type="submit"
                  variant="filled"
                  size="base"
                  className="mt-2 w-full"
                >
                  Schedule a Site Visit
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}