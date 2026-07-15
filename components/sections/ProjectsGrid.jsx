import Link from "next/link";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ArrowLink from "@/components/ui/ArrowLink";
import ParallaxImage from "@/components/ui/ParallaxImage";

const PROJECTS = [
  {
    name: "Fortune Hestia",
    heading: "Live the Greek Life",
    description:
      "Discover Luxury Villas in Bangalore within Fortune Cosmos, where timeless Greek-inspired architecture, open green spaces and thoughtfully crafted living come together beautifully.",
    href: "http://fortunehestia.in",
    image: "/images/2.png",
  },
  {
    name: "Fortune Zofra",
    heading: "Contemporary Living, Refined",
    description:
      "Experience thoughtfully designed residences where contemporary architecture, refined interiors and everyday comfort create a sophisticated urban lifestyle.",
    href: null,
    image: "/images/astra.png",
  },
  {
    name: "Fortune Astra",
    heading: "Elevated Urban Living",
    description:
      "Discover thoughtfully crafted residences that blend modern architecture, premium amenities and timeless design for an exceptional city living experience.",
    href: null,
    image: "/images/zofra.png",
  },
];

function ProjectCard({ project }) {
  const Wrapper = project.href ? Link : "div";
  const wrapperProps = project.href ? { href: project.href } : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={`group flex flex-col gap-4 ${project.href ? "" : "cursor-default"}`}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <ParallaxImage
          src={project.image}
          alt={`${project.name} — exterior, Fortune Cosmos`}
          className="h-full w-full"
          imageClassName={`object-cover ${
            project.href
              ? "transition-transform duration-[900ms] ease-signature group-hover:scale-105"
              : ""
          }`}
          sizes="(min-width: 1024px) 90vw, (min-width: 640px) 50vw, 100vw"
          intensity={90}
        />
      </div>
      <div className="flex flex-col gap-2 border-t border-line-light pt-6">
        <span className="eyebrow text-brand">{project.name}</span>
        <h3 className="text-h5 font-display italic text-text-dark">
          {project.heading}
        </h3>
        <p className="text-body text-text-medium">{project.description}</p>
        {project.href ? (
          <ArrowLink href={project.href} className="mt-2">
            View Details
          </ArrowLink>
        ) : (
          <span className="mt-2 inline-flex w-fit items-center gap-2 font-body text-brow font-semibold uppercase tracking-eyebrow text-text-medium/60">
            Details Coming Soon
          </span>
        )}
      </div>
    </Wrapper>
  );
}

export default function ProjectsGrid() {
  return (
    <Section tone="main" id="projects">
      <div className="flex flex-col gap-l">
        <SectionHeading
          eyebrow="Our Built Projects"
          heading="Communities we've brought to life across Bangalore."
        />
        <div className="grid gap-x-8 gap-y-l sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </Section>
  );
}