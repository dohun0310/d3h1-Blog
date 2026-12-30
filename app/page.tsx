import type { Metadata } from "next";
import PostList from "@/components/post-list/list";
import { siteConfig } from "@/lib/data/site";
import { getPostSummaries } from "@/lib/posts/service";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default async function Home() {
  const posts = await getPostSummaries();

  return <PostList title={siteConfig.description} posts={posts} />;
}
