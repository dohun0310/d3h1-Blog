import GithubSlugger from "github-slugger";
import type { PostHeading } from "@/lib/types/post";

// MDX 원문에서 목차에 쓸 제목을 읽는다.
// id는 rehype-slug가 본문 제목에 붙이는 값과 같아야 하므로, 같은 slugger로 모든 제목을 순서대로 처리한다.
export function readHeadings(source: string): PostHeading[] {
  const slugger = new GithubSlugger();

  return source
    .replace(/^```[\s\S]*?^```/gm, "")
    .split("\n")
    .flatMap((line) => {
      const match = line.match(/^(#{1,6})\s+(.+?)\s*$/);
      if (!match) return [];

      const text = match[2]
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/[`*]/g, "")
        .replace(/\\(.)/g, "$1");
      return [{ id: slugger.slug(text), text, depth: match[1].length }];
    });
}
