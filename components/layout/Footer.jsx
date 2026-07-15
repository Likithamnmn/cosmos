"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { footerNav } from "@/data/navigation";

function FooterColumn({ title, links }) {
  return (
    <div className="flex flex-col gap-4">
      <span className="eyebrow text-brand-invert">{title}</span>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="link-underline font-body text-body text-text-light/85"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer id="footer" className="relative overflow-hidden bg-bg-dark text-text-light">
      {/* Faded site-plan background, full-bleed behind the whole footer */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/back.png"
          alt=""
          aria-hidden="true"
          fill
          className="object-cover opacity-[0.08]"
        />
        <div className="absolute inset-0 bg-bg-dark/70" />
      </div>

      <Container className="relative z-10 flex flex-col gap-2xl py-2xl md:py-3xl">
        {/* TOP SPLIT — brand statement + nav left, popping enquiry card right */}
        <div className="grid gap-2xl lg:grid-cols-[1.2fr,1fr] lg:items-start">
          <div className="flex flex-col gap-2xl">
            <div className="flex flex-col gap-4">
              <span className="font-display text-h2   text-text-light">
                Fortune Cosmos
                <br />
                <span className="text-brand-invert">
                  Life Beyond the Home
                </span>
              </span>
              <p className="max-w-sm text-body text-text-light/75">
                A private advisory representing distinctive homes, vineyard
                estates and waterfront residences across California.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
              <FooterColumn title="Explore" links={footerNav.explore} />
              <FooterColumn title="Company" links={footerNav.company} />
              <FooterColumn title="Support" links={footerNav.support} />
            </div>
          </div>

          {/* Popping enquiry card — solid white/light surface so it reads
              as the visual anchor floating above the faded map background,
              same spirit as the reference layout's "Schedule a Site Visit"
              card. Swap the <form> below for your actual lead-capture /
              "uplift" embed when ready, e.g.:
              <iframe src="YOUR_FORM_EMBED_URL" className="h-[280px] w-full border-0" title="Enquiry Form" />
          */}
          <div className="relative w-full border border-brand/25 bg-surface p-xl shadow-[0_40px_100px_-20px_rgba(0,0,0,0.55)] lg:justify-self-end lg:max-w-md">
            {/* Fine corner accents — a quiet nod to the villas' architectural lines */}
            <span className="pointer-events-none absolute left-0 top-0 h-6 w-6 border-l border-t border-brand/50" />
            <span className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 border-b border-r border-brand/50" />

            <form className="flex flex-col gap-8">
              <div>
                <span className="eyebrow text-brand">By Private Appointment</span>
                <p className="mt-3 font-display text-h4 text-text-dark">
                  Schedule a Site Visit
                </p>
                <div className="mt-4 h-px w-12 bg-brand/50" />
                <p className="mt-4 text-body text-text-medium">
                  Leave your details and our team will arrange a guided
                  walk-through, at a time of your choosing.
                </p>
              </div>

              <div className="flex flex-col gap-6">
                <label className="flex flex-col gap-2.5">
                  <span className="eyebrow text-text-medium/70">
                    Full Name
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full border-0 border-b border-line-light bg-transparent px-0 py-2 text-body text-text-dark placeholder:text-text-medium/40 transition-colors focus:border-brand focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-2.5">
                  <span className="eyebrow text-text-medium/70">
                    Phone Number
                  </span>
                  <input
                    type="tel"
                    required
                    placeholder="+91 00000 00000"
                    className="w-full border-0 border-b border-line-light bg-transparent px-0 py-2 text-body text-text-dark placeholder:text-text-medium/40 transition-colors focus:border-brand focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-2.5">
                  <span className="eyebrow text-text-medium/70">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="you@email.com"
                    className="w-full border-0 border-b border-line-light bg-transparent px-0 py-2 text-body text-text-dark placeholder:text-text-medium/40 transition-colors focus:border-brand focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  required
                  className="mt-0.5 h-4 w-4 shrink-0 border-line-light text-brand focus:ring-brand"
                />
                <span className="text-footnote text-text-medium">
                  I agree to be contacted regarding Fortune Cosmos and accept
                  the privacy policy.
                </span>
              </label>

              <Button
                type="submit"
                variant="filled"
                size="base"
                className="group inline-flex w-full items-center justify-center gap-2.5 uppercase tracking-eyebrow"
              >
                Book a Private Tour
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 ease-signature group-hover:translate-x-1"
                />
              </Button>
            </form>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-line-dark pt-l text-footnote text-text-light/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Fortune  Cosmos. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/contact" className="link-underline">
              Privacy Policy
            </Link>
            <Link href="/contact" className="link-underline">
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}