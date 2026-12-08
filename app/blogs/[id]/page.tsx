import PageBody, { editorialGrid } from "@/components/common/PageBody";
import { notFound } from "next/navigation";
import data from "@/data/data.json";
import BlogDetailSection from "@/components/sections/Blog/BlogDetailSection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import RecentPostsSidebarWidget from "@/components/sections/Blog/RecentPostsSidebarWidget";
import Sidebar from "@/components/sections/Sidebar/Sidebar";

const sections = data.categories.Realestate.sections;

export default async function BlogDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const blogs = sections.BlogListing.variants.RealEstateBlogListing1.blogs;
  const blogCategories =
    sections.BlogCategories.variants.BlogCategories.categories;
  const blog = blogs.find((item) => item.id === id);
  if (!blog) notFound();
  return (
    <>
      <PageBanner
        data={{
          ...sections.PageBanner.variants.RealEstateBlogDetailPageBanner1,
          title: blog.title,
          backgroundImage: blog.bannerImage,
        }}
      />
      <PageBody className={editorialGrid}>
        <BlogDetailSection
          blog={blog}
          data={sections.BlogDetail.variants.RealEstateBlogDetail1}
        />
        <aside className="grid min-w-0 gap-3 lg:sticky lg:top-36">
          <Sidebar
            data={{ blogs, blogCategories }}
            settings={sections.SidebarSettings.variants.BlogSidebarSettings}
          />
          <RecentPostsSidebarWidget
            blogs={blogs.filter((item) => item.id !== blog.id)}
            data={
              sections.RecentPostsSettings.variants.RecentPostsSidebarWidget
            }
          />
        </aside>
      </PageBody>
    </>
  );
}
