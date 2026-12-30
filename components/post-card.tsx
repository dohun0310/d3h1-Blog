import Image from "next/image";
import type { SearchIndexEntry } from "@/lib/types/post";

// 검색 결과 썸네일은 40px(lg 이상 48px) 고정이다.
const THUMBNAIL_SIZES = "(min-width: 60.25rem) 48px, 40px";

export default function PostCard({ post }: { post: SearchIndexEntry }) {
  return (
    <>
      <Image
        src={post.teaser}
        alt={post.title}
        width={480}
        height={480}
        sizes={THUMBNAIL_SIZES}
        className="w-10 lg:w-12 h-10 lg:h-12 object-cover rounded-lg"
      />
      <article className="flex-1 min-w-0">
        <h2 className="text-sm lg:text-base font-bold truncate">
          {post.title}
        </h2>
        <p className="text-xs lg:text-sm mt-1 truncate text-gray-500 dark:text-gray-400">
          {post.excerpt}
        </p>
      </article>
      <span className="text-xs lg:text-sm px-2 py-1 bg-foreground/5 rounded-md">
        {post.category}
      </span>
    </>
  );
}
