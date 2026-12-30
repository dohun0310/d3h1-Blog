import CategoryNav from "@/components/post-list/category-nav";
import PostRow from "@/components/post-row";
import { ALL_CATEGORY_LABEL } from "@/lib/data/categories";
import type { PostSummary } from "@/lib/posts/service";

// 첫 화면에 보일 수 있는 글의 사진은 lazy 로딩하지 않는다.
const EAGER_COUNT = 5;

export interface PostListProps {
  posts: PostSummary[];
  selectedCategory?: string;
}

export default function PostList({
  posts,
  selectedCategory = ALL_CATEGORY_LABEL,
}: PostListProps) {
  return (
    <>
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
