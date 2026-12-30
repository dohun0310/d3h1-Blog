import Link from "next/link";
import Image from "next/image";
import type { PostSummary } from "@/lib/types/post";
import { formatDate } from "@/lib/utils/date";

const THUMBNAIL_SIZES = "(min-width: 60.25rem) 208px, (min-width: 39.625rem) 160px, 112px";

export default function PostRow({
  post,
  eager = false,
}: {
  post: PostSummary;
  eager?: boolean;
}) {
  return (
    <Link
      href={`/${post.slug}`}
      className="group flex items-center gap-4 sm:gap-6 lg:gap-8 py-4 lg:py-6 break-keep"
    >
      <Image
        // next/image는 클라이언트 컴포넌트라 StaticImageData를 그대로 넘기면 쓰지 않는 blurDataURL까지
        // HTML에 직렬화된다. 크기는 width와 height로 따로 넘기므로 이미지 경로만 넘긴다.
        src={post.teaser.src}
        alt=""
        width={416}
        height={234}
        sizes={THUMBNAIL_SIZES}
        loading={eager ? "eager" : "lazy"}
        className="shrink-0 w-28 aspect-4/3 sm:w-40 sm:aspect-video lg:w-52 object-cover rounded-lg"
      />
      <span className="min-w-0 flex flex-col">
        <span className="font-bold lg:text-xl/snug text-pretty transition-colors
          group-hover:text-purple-600 dark:group-hover:text-purple-400"
        >
          {post.title}
        </span>
        <span className="hidden lg:line-clamp-2 mt-1.5 text-base/normal text-gray-600 dark:text-gray-400">
          {post.excerpt}
        </span>
        <span className="mt-1.5 lg:mt-2.5 flex flex-wrap gap-x-2.5 text-sm text-gray-600 dark:text-gray-400">
          <span>{post.category}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </span>
      </span>
    </Link>
  );
}
