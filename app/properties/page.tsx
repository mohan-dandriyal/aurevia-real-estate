import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PropertyListSection from "@/components/sections/Properties/PropertyListSection";
import PageBody from "@/components/common/PageBody";

const sections = data.categories.Realestate.sections;

export default function Properties() {
  const catalog = sections.PropertyCatalog.variants.RealEstatePropertyCatalog1;
  const { properties } = catalog;

  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstatePropertiesPageBanner1}
      />
      <PageBody className="catalog-workspace">
        <section className="catalog-results" aria-label="Property results">
          <div className="catalog-results-summary">
            <p>
              {properties.length}{" "}
              {properties.length === 1 ? catalog.ui.singularLabel : catalog.ui.pluralLabel}
            </p>
          </div>
          {properties.length ? (
            <PropertyListSection data={catalog} />
          ) : (
            <p className="border border-border bg-surface p-6 text-text-light">
              {catalog.ui.emptyLabel}
            </p>
          )}
        </section>
      </PageBody>
    </>
  );
}
