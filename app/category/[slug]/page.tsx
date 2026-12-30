import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostList from "@/components/post-list/list";
import { getPostSummaries } from "@/lib/posts/service";
import { categories, findCategoryBySlug } from "@/lib/data/categories";
import { siteConfig } from "@/lib/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params
}: { params: Promise<{
  slug: string
}> }): Promise<Metadata> {
  const { slug } = await params;
  const category = findCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const description = `${siteConfig.name}의 ${category.label} 카테고리 글 목록입니다.`;

  return {
    title: category.label,
    description,
    alternates: {
      canonical: `/category/${slug}`,
    },
    openGraph: {
      type: "website",
      url: `${siteConfig.url}/category/${slug}`,
      title: category.label,
      description,
      siteName: siteConfig.name,
    },
  };
}

export default async function Category({
  params
}: { params: Promise<{
  slug: string
}> }) {
  const { slug } = await params;
  const category = findCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const posts = await getPostSummaries();
  const filteredPosts = posts.filter((post) => post.category === category.label);

  return (
    <>
      <h1 className="text-[1.75rem]/snug lg:text-4xl/snug font-bold tracking-tight">
        {category.label}
      </h1>
      <p className="mt-2 mb-8 lg:mb-10 text-gray-600 dark:text-gray-400">
        글 {filteredPosts.length}편
      </p>
      <PostList posts={filteredPosts} selectedCategory={category.label} />
    </>
  );
}
