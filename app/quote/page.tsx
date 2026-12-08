import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import QuoteFeaturesSection from "@/components/sections/Quote/QuoteFeaturesSection";
import QuoteFormSection from "@/components/sections/Quote/QuoteFormSection";
import QuoteHeaderSection from "@/components/sections/Quote/QuoteHeaderSection";
import QuoteSidebarWidget from "@/components/sections/Quote/QuoteSidebarWidget";
import PageBody from "@/components/common/PageBody";

const sections = data.categories.Realestate.sections;

export default function Quote() {
  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstateQuotePageBanner1}
      />
      <PageBody>
        <QuoteHeaderSection
          data={sections.QuoteHeader.variants.QuoteHeaderSection}
        />
        <div className="consultation-layout">
          <aside className="min-w-0 self-start rounded-lg border border-border bg-bg-alt p-3 sm:p-4">
            <QuoteSidebarWidget
              data={sections.QuoteSidebar.variants.QuoteSidebarWidget}
              contact={
                sections.ContactDetails.variants.RealEstateContactDetails1
              }
            />
          </aside>
          <QuoteFormSection
            data={sections.QuoteFormSection.variants.RealEstateQuoteForm1}
          />
        </div>
      </PageBody>
      <QuoteFeaturesSection
        data={sections.QuoteFeatures.variants.QuoteFeaturesSection}
      />
    </>
  );
}
