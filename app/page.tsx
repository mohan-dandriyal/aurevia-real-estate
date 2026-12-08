import data from "@/data/data.json";
import HomeHero from "@/components/sections/Home/HomeHero";
import LatestProjectsSection from "@/components/sections/Home/LatestProjectsSection";
import OurServicesSection from "@/components/sections/Home/OurServicesSection";
import WeAreSection from "@/components/sections/Home/WeAreSection";
import HowItWorksSection from "@/components/sections/Home/HowItWorksSection";
import TestimonialsSection from "@/components/sections/Home/TestimonialsSection";
import LatestBlogsSection from "@/components/sections/Home/LatestBlogsSection";

const sections = data.categories.Realestate.sections;
const catalog = sections.PropertyCatalog.variants.RealEstatePropertyCatalog1;
const projects = sections.LatestProjects.variants.RealEstateLatestProject1;
const story = sections.Features.variants.RealEstateFeatures1;
const stats = sections.CompanyStatistics.variants.RealEstateStats1;
const services = sections.ServiceListing.variants.RealEstateServiceListing1;
const journey = sections.Highlight.variants.RealEstateHighlight1;
const reviews = sections.Testimonial.variants.RealEstateTestimonial1;
const journal = sections.Blog.variants.RealEstateBlog1;

export default function Home() {
  return (
    <>
      <HomeHero data={sections.Banner.variants.RealEstateBanner1} />
      <div className="home-content">
        <LatestProjectsSection projects={projects} catalog={catalog} />
        <OurServicesSection services={services} />
        <WeAreSection story={story} stats={stats} />
        <HowItWorksSection journey={journey} />
        <TestimonialsSection reviews={reviews} />
        <LatestBlogsSection journal={journal} />
      </div>
    </>
  );
}
