import Link from "next/link";
import PostRow from "@/components/post-row";
import type { PostSummary } from "@/lib/posts/service";

interface PostNavigationProps {
  previous?: PostSummary;
  next?: PostSummary;
  relatedPosts: PostSummary[];
}

function AdjacentPostLink({
  label,
  post,
  className = "",
}: {
  label: string;
  post: PostSummary;
  className?: string;
}) {
  return (
    <Link href={`/${post.slug}`} className={`group flex flex-col gap-1 py-5 ${className}`}>
      <span className="text-sm text-gray-600 dark:text-gray-400">{label}</span>
      <span className="font-bold lg:text-lg/normal text-pretty transition-colors
        group-hover:text-purple-600 dark:group-hover:text-purple-400"
      >
        {post.title}
      </span>
    </Link>
  );
}

export default function PostNavigation({
  previous,
  next,
  relatedPosts,
}: PostNavigationProps) {
  return (
    <nav aria-label="다른 글 탐색" className="my-16 lg:my-20 flex flex-col gap-12">
      <div className="border-y border-gray-100 dark:border-gray-800
        divide-y divide-gray-100 dark:divide-gray-800
        sm:grid sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0"
      >
        {previous && <AdjacentPostLink label="이전 글" post={previous} />}
        {next && (
          <AdjacentPostLink label="다음 글" post={next} className="sm:col-start-2 sm:text-right" />
        )}
      </div>

      {relatedPosts.length > 0 && (
        <section aria-labelledby="related-posts-heading">
          <h2 id="related-posts-heading" className="pb-2 text-lg font-bold lg:text-xl">
            관련 글
          </h2>
          <ul className="divide-y divide-gray-100 dark:divide-gray-800">
            {relatedPosts.map((post) => (
              <li key={post.slug}>
                <PostRow post={post} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </nav>
  );
}
