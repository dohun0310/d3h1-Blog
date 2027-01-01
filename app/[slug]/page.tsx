import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Comments from "@/components/comments";
import JsonLd from "@/components/json-ld";
import PostAuthor from "@/components/post-author";
import PostNavigation from "@/components/post-navigation";
import TableOfContents from "@/components/table-of-contents";
import {
  getAdjacentPosts,
  getPost,
  getPostHeadings,
  getPostList,
  getPostSummary,
  getRelatedPosts,
} from "@/lib/posts/service";
import { siteConfig, authorName } from "@/lib/data/site";
import { categories } from "@/lib/data/categories";
import { buildPostJsonLd } from "@/lib/utils/jsonLd";
import { formatDate } from "@/lib/utils/date";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getPostList().then((posts) => posts.map(({ slug }) => ({ slug })));
}

export async function generateMetadata({
  params
}: { params: Promise<{
  slug: string
}> }): Promise<Metadata> {
  const { slug } = await params;
  const { title, excerpt, date, category } = await getPostSummary(slug);

  return {
    title,
    description: excerpt,
    alternates: {
      canonical: `/${slug}`,
    },
    openGraph: {
      type: "article",
      url: `${siteConfig.url}/${slug}`,
      title,
      description: excerpt,
      siteName: siteConfig.name,
      publishedTime: date,
      authors: [authorName],
      section: category,
    },
    twitter: {
      card: "summary_large_image",
      site: "@dohun0310",
      title,
      description: excerpt,
    },
  };
}

export default async function Post({
  params
}: { params: Promise<{
  slug: string
}> }) {
  const { slug } = await params;

  // dynamicParams=false라 미등록 slug는 여기 도달 전 404 — 로딩 실패는 그대로 드러낸다
  const [post, summary, headings, adjacentPosts, relatedPosts] = await Promise.all([
    getPost(slug),
    getPostSummary(slug),
    getPostHeadings(slug),
    getAdjacentPosts(slug),
    getRelatedPosts(slug),
  ]);
  const { Content } = post;
  const { title, date, category, teaser } = summary;
  const categorySlug = categories.find(({ label }) => label === category)?.slug;

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_12.5rem] lg:gap-12">
      <article className="min-w-0 break-keep">
        <JsonLd data={buildPostJsonLd(summary)} />
        <h1 className="text-[1.75rem]/snug lg:text-4xl/snug font-bold tracking-tight text-pretty">
          {title}
        </h1>
        <p className="mt-4 flex gap-2.5 text-sm lg:text-base text-gray-600 dark:text-gray-400">
          {categorySlug ? (
            <Link
              href={`/category/${categorySlug}`}
              className="font-medium text-purple-600 dark:text-purple-400 hover:underline"
            >
              {category}
            </Link>
          ) : (
            <span>{category}</span>
          )}
          <time dateTime={date}>{formatDate(date)}</time>
        </p>
        <Image
          src={teaser}
          alt={`${title} 티저 사진`}
          sizes="(min-width: 60.25rem) 736px, 100vw"
          className="mt-8 w-full h-auto rounded-xl"
          fetchPriority="high"
          preload
        />
        <div className="mt-8 lg:mt-10
            [&_pre]:py-5 [&_pre]:my-6
            [&_pre::-webkit-scrollbar]:hidden [&_pre]:overflow-x-auto
            [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-gray-100 dark:[&_pre]:border-gray-800
            [&_pre_span[data-line]]:inline-block [&_pre_span[data-line]]:px-5
            [&_pre_span[data-line]]:text-xs lg:[&_pre_span[data-line]]:text-sm
            [&_code]:px-1 [&_code]:py-0.5 [&_code]:rounded-md
            [&_code]:bg-gray-100 dark:[&_code]:bg-gray-800"
        >
          <Content />
        </div>
        <PostAuthor className="mt-16 flex items-center gap-4" />
        <PostNavigation
          previous={adjacentPosts.previous}
          next={adjacentPosts.next}
          relatedPosts={relatedPosts}
        />
        <Comments />
      </article>
      {headings.length > 0 && (
        <aside className="hidden lg:block">
          <div className="sticky top-32 max-h-[calc(100dvh-10rem)] overflow-y-auto">
            <TableOfContents headings={headings} />
          </div>
        </aside>
      )}
    </div>
  );
}
