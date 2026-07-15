import Hero from "@/components/sections/Hero";
import StatsAwards from "@/components/sections/StatsAwards";
import IntroSplit from "@/components/sections/IntroSplit";
import FeaturedProperties from "@/components/sections/FeaturedProperties";
import ServicesGrid from "@/components/sections/ServicesGrid";
import Amenities from "@/components/sections/Amenities";
import Since from "@/components/sections/Since";
import ProjectsGrid from "@/components/sections/ProjectsGrid";
import Testimonials from "@/components/sections/Testimonials";
import Journal from "@/components/sections/Journal";
import CTABanner from "@/components/sections/CTABanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsAwards />
      <IntroSplit />
      <Since />
      <FeaturedProperties />
      <ServicesGrid />
      <Amenities />
      <ProjectsGrid />
      <Testimonials />
      <Journal />
      
    </>
  );
}
