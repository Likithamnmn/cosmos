"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

const TESTIMONIALS = [
  {
    quote:
      "Excellent transparency, premium build quality, and timely delivery. Highly recommend Fortune Hestia to homebuyers.",
    name: "Bindu",
    location: "Homeowner, Fortune Hestia",
  },
  {
    quote:
      "I chose Fortune Hestia after comparing multiple projects. The location, pricing, and premium amenities made the decision easy. What I appreciated most was their honesty and professionalism throughout the process.",
    name: "Sindhu Kumari",
    location: "Resident, Fortune Hestia",
  },
  {
    quote:
      "Great value for money! Fortune Hestia offers luxurious living at an affordable price point. The clubhouse and open spaces are perfect for families.",
    name: "Nagabushan",
    location: "Investor, Fortune Hestia",
  },
];

const AUTO_ROTATE_MS = 3500;

function ArrowButton({ direction, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous testimonial" : "Next testimonial"}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-medium text-text-dark transition-colors duration-400 ease-signature hover:border-brand hover:bg-brand/10"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={direction === "prev" ? "rotate-180" : ""}
      >
        <path
          d="M2 8H14M14 8L9 3M14 8L9 13"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (TESTIMONIALS.length <= 1) return;
    const interval = setInterval(() => {
      setCurrent((c) => (c + 1) % TESTIMONIALS.length);
    }, AUTO_ROTATE_MS);
    return () => clearInterval(interval);
  }, []);

  const goPrev = () =>
    setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const goNext = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length);

  return (
    <Section tone="accent">
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-xl md:grid-cols-2 md:gap-2xl md:items-center">
        {/* Left: heading + dot nav */}
        <div className="flex flex-col gap-5">
          <SectionHeading
            eyebrow="In Their Words"
            heading="Trusted by families across Bangalore."
          />

          <p className="max-w-md text-footnote text-text-medium">
            Real experiences from homeowners, residents, and investors who chose
            Fortune Hestia — in their own words.
          </p>

          <div className="flex items-center gap-3 pt-1">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrent(index)}
                className={`h-1.5 rounded-full transition-all duration-400 ease-signature ${
                  current === index ? "w-8 bg-brand" : "w-1.5 bg-line-medium"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Right: animated testimonial stack, flanked by arrow nav */}
        <div className="flex items-center gap-3">
          <ArrowButton direction="prev" onClick={goPrev} />

          <div className="relative min-h-[260px] flex-1 sm:min-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.figure
                key={current}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="flex h-full flex-col gap-4 rounded-xl border border-line-medium bg-bg-main p-6 shadow-[0_1px_0_0_rgba(0,0,0,0.03)] transition-colors duration-400 ease-signature hover:border-brand/40"
              >
                <span className="font-display text-h2 leading-none text-brand/40">
                  &ldquo;
                </span>
                <blockquote className="flex-1 text-footnote italic text-text-dark">
                  {TESTIMONIALS[current].quote}
                </blockquote>
                <figcaption className="flex flex-col gap-0.5 border-t border-line-medium/60 pt-3">
                  <span className="text-footnote font-semibold uppercase tracking-eyebrow text-text-dark">
                    {TESTIMONIALS[current].name}
                  </span>
                  <span className="text-footnote text-text-medium">
                    {TESTIMONIALS[current].location}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            {/* Decorative accents, matching the reference layout's corner blocks */}
            <div className="pointer-events-none absolute -bottom-3 -left-3 h-16 w-16 rounded-xl border border-brand/20 bg-brand/10" />
            <div className="pointer-events-none absolute -top-3 -right-3 h-16 w-16 rounded-xl border border-brand/20 bg-brand/10" />
          </div>

          <ArrowButton direction="next" onClick={goNext} />
        </div>
      </div>
    </Section>
  );
}