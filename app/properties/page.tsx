import data from "@/data/data.json";
import Link from "next/link";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PropertyListSection from "@/components/sections/Properties/PropertyListSection";
import PropertySearchSidebarWidget from "@/components/sections/Properties/PropertySearchSidebarWidget";
import PageBody from "@/components/common/PageBody";

const sections = data.categories.Realestate.sections;

export default async function Properties({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string | string[];
    location?: string | string[];
  }>;
}) {
  const { q, location } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const place = typeof location === "string" ? location : "";
  const catalog = sections.PropertyCatalog.variants.RealEstatePropertyCatalog1;
  const locations = [
    ...new Set(catalog.properties.map((property) => property.location)),
  ];
  const properties = catalog.properties.filter((property) => {
    const summary =
      `${property.title} ${property.location} ${property.address}`.toLowerCase();
    return (
      summary.includes(query.toLowerCase()) &&
      (!place || property.location === place)
    );
  });

  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstatePropertiesPageBanner1}
      />
      <PageBody className="catalog-workspace">
        <aside className="catalog-filters" aria-label="Property filters">
        <PropertySearchSidebarWidget
          data={sections.PropertySearch.variants.PropertySearchSidebarWidget}
          action={catalog.ui.detailBasePath}
          locations={locations}
          query={query}
          place={place}

        />
        </aside>
        <section className="catalog-results" aria-label="Property results">
        <div className="catalog-results-summary">
          <p>
            {properties.length}{" "}
            {properties.length === 1 ? catalog.ui.singularLabel : catalog.ui.pluralLabel}
          </p>
          {(query || place) && (
            <Link href={catalog.ui.detailBasePath} className="text-accent hover:underline">
              {catalog.ui.clearFiltersLabel}
            </Link>
          )}
        </div>
        {properties.length ? (
          <PropertyListSection
            key={`${query}|${place}`}
            data={{ ...catalog, properties }}
          />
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
