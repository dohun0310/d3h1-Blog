import CategoryNav from "@/components/post-list/category-nav";
import PostRow from "@/components/post-row";
import { ALL_CATEGORY_LABEL } from "@/lib/data/categories";
import type { PostSummary } from "@/lib/posts/service";

// 첫 화면에 보일 수 있는 글의 사진은 lazy 로딩하지 않는다.
const EAGER_COUNT = 5;

export interface PostListProps {
  title: string;
  posts: PostSummary[];
  selectedCategory?: string;
}

export default function PostList({
  title,
  posts,
  selectedCategory = ALL_CATEGORY_LABEL,
}: PostListProps) {
  return (
    <>
      <h1 className="text-[1.75rem]/snug lg:text-4xl/snug font-bold tracking-tight text-pretty break-keep">
        {title}
      </h1>
      <p className="mt-2 mb-8 lg:mb-10 text-gray-600 dark:text-gray-400">
        글 {posts.length}편
      </p>
      <CategoryNav selected={selectedCategory} />
      <ul className="divide-y divide-gray-100 dark:divide-gray-800">
        {posts.map((post, index) => (
          <li key={post.slug}>
            <PostRow post={post} eager={index < EAGER_COUNT} />
          </li>
        ))}
      </ul>
    </>
  );
}
