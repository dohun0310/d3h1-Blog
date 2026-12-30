import type { Metadata } from "next";
import HomeBanner from "@/components/home-banner";
import PostList from "@/components/post-list/list";
import { siteConfig } from "@/lib/data/site";
import { getPostSummaries } from "@/lib/posts/service";
import { getLatestMonthDays } from "@/lib/utils/date";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default async function Home() {
  const posts = await getPostSummaries();

  return (
    <>
      <h1 className="sr-only">{siteConfig.description}</h1>
      <HomeBanner postDays={getLatestMonthDays(posts.map(({ date }) => date))} />
      <div className="mt-4 lg:mt-6">
        <PostList posts={posts} />
      </div>
    </>
  );
}
