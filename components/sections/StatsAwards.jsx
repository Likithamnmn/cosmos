import { ShieldCheck, Award, Trees, BadgeCheck } from "lucide-react";
import CountUp from "@/components/ui/CountUp";

const whyItems = [
  {
    icon: ShieldCheck,
    label: "Pre-RERA Approved",
  },
  {
    icon: Award,
    value: 20,
    suffix: "+",
    label: "Years of Trust",
  },
  {
    icon: Trees,
    value: 50,
    suffix: "%",
    label: "Open Spaces",
  },
  {
    icon: BadgeCheck,
    label: "BMRDA Approved",
  },
];

export default function WhyFortuneCosmos() {
  return (
    <section className="relative overflow-hidden border-y border-brand/15 bg-[#0B2A1C]">
      {/* Ambient glow — soft brand-colored light behind the center of the row */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[100px]"
      />
      {/* Faint corner vignette for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.04),_transparent_60%)]"
      />

      <div className="relative mx-auto w-full max-w-container px-pp py-l md:py-xl">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="eyebrow text-brand">Why Fortune Cosmos</span>
          <h2 className="max-w-xl font-display text-h3  leading-[1.1] text-text-light">
            Built on Trust, Designed for Life
          </h2>
          {/* Ornamental rule */}
          <span className="h-px w-16 bg-gradient-to-r from-transparent via-brand/70 to-transparent" />
        </div>

        <div className="mt-l grid grid-cols-2 gap-y-l md:grid-cols-4 md:gap-y-0">
          {whyItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="group relative flex flex-col items-center gap-2 px-s text-center"
              >
                {/* Faded hairline divider instead of a hard border */}
                {index !== 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1/2 hidden h-12 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-text-light/15 to-transparent md:block"
                  />
                )}

                {/* Icon badge — layered ring with glow on hover */}
                <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-brand/25 bg-brand/[0.07] transition-all duration-500 ease-out group-hover:border-brand/50 group-hover:bg-brand/[0.12] group-hover:shadow-[0_0_24px_-4px_rgba(184,235,134,0.35)]">
                  <span className="absolute inset-0 rounded-full border border-brand/10" style={{ inset: "-5px" }} />
                  <Icon className="h-5 w-5 text-brand" strokeWidth={1.25} />
                </span>

                {typeof item.value === "number" ? (
                  <span className="font-display text-h4 italic text-brand">
                    <CountUp value={item.value} />
                    <span className="not-italic">{item.suffix}</span>
                  </span>
                ) : (
                  <span className="h-[1px]" />
                )}

                <span className="text-footnote uppercase tracking-eyebrow text-text-light/70">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}