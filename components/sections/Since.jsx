"use client";

import { useState } from "react";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import ParallaxImage from "@/components/ui/ParallaxImage";
import { X } from "lucide-react";

function ExploreModal({ onClose }) {
  const [formState, setFormState] = useState({ name: "", phone: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Wire this up to your actual lead-capture endpoint when ready.
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-bg-dark/70 px-pp backdrop-blur-sm"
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
            <p className="font-display text-h4 text-text-dark">Thank you</p>
            <div className="mx-auto mt-2 h-px w-10 bg-brand" />
            <p className="mt-3 text-body text-text-medium">
              Our team will reach out shortly to help you explore everyday
              living at Fortune Cosmos.
            </p>
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              size="base"
              className="mt-l border-text-dark text-text-dark hover:bg-text-dark hover:text-bg-accent"
            >
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <span className="eyebrow text-brand">Explore Everyday Living</span>
              <h3 className="mt-1 font-display text-h4 text-text-dark">
                Tell Us a Little About You
              </h3>
              <p className="mt-2 text-footnote text-text-medium">
                Share your details and our advisors will help you explore
                life at Fortune Cosmos.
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
              Submit
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function Since() {
  const [showForm, setShowForm] = useState(false);

  return (
    <Section tone="dark" className="py-2xl md:py-3xl">
      <div className="grid items-center gap-2xl lg:grid-cols-2">
        {/* TEXT SIDE */}
        <div className="flex max-w-xl flex-col justify-center gap-5">
          <span className="eyebrow text-brand-invert">Since 2000</span>
          <h2 className="font-display text-h2 italic leading-[1.1] text-text-light">
            Where Life Finds Its Rhythm.
          </h2>
          <p className="text-body text-text-light/80">
            Wake up to peaceful mornings, unwind in open green spaces, and create lasting memories in a community thoughtfully crafted for every generation.
          </p>
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="group mt-3 inline-flex w-fit items-center gap-2 text-body text-text-light transition-colors duration-300 ease-signature hover:text-brand-invert"
          >
            <span className="link-underline">Explore Everyday Living</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="transition-transform duration-300 ease-signature group-hover:translate-x-1"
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
        </div>

        {/* IMAGE SIDE — collage of family / lifestyle photos rather than a
            single frame, so the section reads as a life being lived, not
            just a building.
            FIX: the row heights are now set on the grid container itself
            (grid-rows with fr units) instead of as h-[42%]/h-[58%] on the
            items. Percentage heights only resolve against a *definite*
            parent height; with auto-sized grid rows that percentage never
            resolved, so the top image's row collapsed to ~0px — that's the
            cropped sliver you saw. fr units size correctly against the
            container's own definite lg:h-[70vh] instead. */}
        <div className="relative grid grid-cols-2 gap-4 lg:h-[70vh] lg:grid-rows-[0.42fr_0.58fr]">
          <ParallaxImage
            src="/images/new4.jpg"
            alt="Family gathered in a sunlit living room"
            className="col-span-2 aspect-[16/10] w-full sm:aspect-[16/9] lg:aspect-auto lg:h-full"
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
            intensity={90}
          />
          <ParallaxImage
            src="/images/new5.jpg"
            alt="Children playing in the villa garden"
            className="aspect-[3/4] w-full lg:aspect-auto lg:h-full"
            sizes="(min-width: 1024px) 25vw, 50vw"
            intensity={110}
          />
          <ParallaxImage
            src="/images/new6.jpg"
            alt="Family sharing a meal together"
            className="aspect-[3/4] w-full lg:aspect-auto lg:h-full"
            sizes="(min-width: 1024px) 25vw, 50vw"
            intensity={130}
          />
        </div>
      </div>

      {showForm && <ExploreModal onClose={() => setShowForm(false)} />}
    </Section>
  );
}