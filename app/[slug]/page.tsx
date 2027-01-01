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
    <article className="break-keep lg:grid lg:grid-cols-[minmax(0,1fr)_12.5rem] lg:gap-x-12">
      <JsonLd data={buildPostJsonLd(summary)} />
      <header className="min-w-0">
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
      </header>
      {/* 글쓴이와 목차는 함께 고정되어 있다가, 티저 사진의 아래 끝이 링크 글자의 아래 끝까지 올라오면
          글쓴이가 티저 사진과 함께 올라가 헤더 뒤로 동시에 사라진다. -mb-3은 링크 글자 아래의 빈 공간이다. */}
      <div className="hidden lg:block -mb-3">
        <PostAuthor className="sticky top-32 flex flex-col gap-3" />
      </div>
      <div className="min-w-0">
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
        <PostAuthor className="mt-16 flex items-center gap-4 lg:hidden" />
        <PostNavigation
          previous={adjacentPosts.previous}
          next={adjacentPosts.next}
          relatedPosts={relatedPosts}
        />
        <Comments />
      </div>
      {headings.length > 0 && (
        <aside className="hidden lg:block print:hidden -mt-400 pointer-events-none">
          {/* sticky는 부모 영역을 벗어나지 못하므로, 목차가 티저 사진 옆까지 올라올 수 있게 영역을 위로 늘린다.
              늘린 높이(400)에 글쓴이와의 간격(6)과 위의 -mb-3(3)을 더한 만큼 비워 두면 목차가 글쓴이를 바로 뒤따른다.
              목차의 처음 위치는 bottom-0과 높이로 정해진다. 20rem은 top-32(8rem), 글쓴이 높이(10.5rem), 간격(1.5rem)의 합이므로
              글쓴이의 크기를 바꾸면 함께 바꿔야 한다. */}
          <div className="h-409" />
          <div className="sticky top-32 bottom-0 h-[calc(100dvh-20rem)] overflow-y-auto pointer-events-auto">
            <TableOfContents headings={headings} />
          </div>
        </aside>
      )}
    </article>
  );
}
