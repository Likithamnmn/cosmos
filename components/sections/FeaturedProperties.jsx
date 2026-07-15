"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Section from "@/components/ui/Section";
import ParallaxImage from "@/components/ui/ParallaxImage";

export default function MasterPlan() {
  const [open, setOpen] = useState(false);

  // Lock body scroll while the modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <Section tone="accent">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* LEFT — map, minimized */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="relative w-full overflow-hidden bg-bg-dark/5 text-left cursor-zoom-in lg:col-span-5"
        >
          <ParallaxImage
            src="/images/back.png"
            alt="Fortune Cosmos — full township master plan"
            className="aspect-[16/9] w-full"
            imageClassName="object-contain"
            intensity={90}
          />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="eyebrow bg-bg-dark/40 px-6 py-3 text-text-light backdrop-blur-sm">
              Master Plan
            </span>
          </div>
        </button>

        {/* RIGHT — heading + description */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <h2 className="max-w-xl font-display text-h2  text-text-dark">
            A Township Designed Around Life
          </h2>
          <p className="max-w-md text-body text-text-medium">
            Thoughtfully located off Sarjapur Road in Bengaluru&apos;s
            thriving IT corridor, Fortune Cosmos is a luxury township in
            Bangalore where Greek-inspired architecture, open green spaces
            and thoughtfully planned amenities come together to create an
            exceptional way of living.
          </p>
        </div>
      </div>

      {/* Inline modal — no external Modal component dependency */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label="Master plan full image"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-bg-dark/80 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          {/* Content */}
          <div className="relative z-10 w-full max-w-6xl">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute -top-10 right-0 md:top-2 md:-right-10 flex h-9 w-9 items-center justify-center rounded-full bg-bg-dark/60 text-text-light hover:bg-bg-dark/80 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>

            <div className="relative w-full aspect-[16/9] bg-bg-dark/5">
              <Image
                src="/images/back.png"
                alt="Fortune Cosmos — full township master plan"
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}