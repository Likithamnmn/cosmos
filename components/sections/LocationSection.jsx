import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export default function LocationSection() {
  return (
    <Section tone="accent" id="location">
      <div className="flex flex-col gap-l">
        <SectionHeading
          eyebrow="Location"
          heading="Connected to Everything That Matters"
          intro="Minutes from Bengaluru's leading IT hubs, schools and everyday essentials."
        />
      </div>
    </Section>
  );
}