import data from "@/data/data.json";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import StatsSection from "@/components/sections/Stats/StatsSection";
import TestimonialGridSection from "@/components/sections/Testimonials/TestimonialGridSection";
const sections = data.categories.Realestate.sections;
export default function Testimonial() {
  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstateTestimonialPageBanner1}
      />
      <TestimonialGridSection
        data={sections.Testimonial.variants.RealEstateTestimonial1}
      />
      <StatsSection data={sections.Stats.variants.Stats} />
      <section className="bg-surface section-space">
        <div className="section-shell">
          <CtaBanner data={sections.CtaBanner.variants.CtaBanner} />
        </div>
      </section>
    </>
  );
}
