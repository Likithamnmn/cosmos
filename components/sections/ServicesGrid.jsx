import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ParallaxImage from "@/components/ui/ParallaxImage";

export default function VisionMission() {
  return (
    <Section tone="alt" id="vision-mission" as="section">
      <div className="grid gap-x-12 gap-y-l lg:grid-cols-[2fr,3fr] items-center">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden">
          <ParallaxImage
            src="/images/father.jpg"
            alt="Father and son resting together in a hammock"
            className="h-full w-full"
            imageClassName="object-cover"
            sizes="(min-width: 1024px) 24rem, 100vw"
            intensity={90}
          />
        </div>

        <div className="flex flex-col gap-l">
          <SectionHeading
            eyebrow="Why We're Here"
            heading="Where Timeless Living Begins."
          />

          <div className="flex flex-col gap-3 border-t border-line-light pt-6">
            <span className="font-display text-h4 italic text-brand">
              Our Vision
            </span>
            <p className="text-body text-text-medium">
              To create better homes, better communities and better futures through thoughtfully planned townships inspired by harmony, nature and timeless design.
            </p>
          </div>

          <div className="flex flex-col gap-3 border-t border-line-light pt-6">
            <span className="font-display text-h4 italic text-brand">
              Our Mission
            </span>
            <p className="text-body text-text-medium">
              To create thoughtfully planned homes and townships that celebrate quality, openness and enduring value, while enriching everyday living for every homeowner.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}