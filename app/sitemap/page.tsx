import data from "@/data/data.json";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import SitemapHeaderSection from "@/components/sections/Sitemap/SitemapHeaderSection";
import SitemapListSection from "@/components/sections/Sitemap/SitemapListSection";
const sections = data.categories.Realestate.sections;
export default function Sitemap() {
  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstateSitemapPageBanner1}
      />
      <section className="bg-[var(--color-bg-alt)] section-space">
        <div className="section-shell">
          <SitemapHeaderSection
            data={sections.SitemapHeader.variants.SitemapHeaderSection}
          />
          <SitemapListSection
            sitemapGroups={
              sections.SitemapLinks.variants.RealEstateSitemapLinks1
                .sitemapGroups
            }
          />
          <div className="mt-10 lg:mt-14">
            <CtaBanner data={sections.CtaBanner.variants.CtaBanner} />
          </div>
        </div>
      </section>
    </>
  );
}
