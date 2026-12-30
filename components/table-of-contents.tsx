"use client";

import { useEffect, useState } from "react";
import type { PostHeading } from "@/lib/types/post";

// 고정 헤더 아래로 이만큼 올라온 제목부터 읽는 중으로 본다. 제목의 scroll-mt보다 조금 커야 한다.
const ACTIVE_OFFSET = 96;

export default function TableOfContents({ headings }: { headings: PostHeading[] }) {
  const [activeId, setActiveId] = useState<string>();

  useEffect(() => {
    const updateActive = () => {
      const passed = headings.filter(({ id }) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= ACTIVE_OFFSET;
      });
      setActiveId(passed.at(-1)?.id);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [headings]);

  return (
    <nav aria-labelledby="toc-heading" className="text-sm break-keep">
      <h2 id="toc-heading" className="font-bold">목차</h2>
      <ul className="mt-3 flex flex-col gap-2.5">
        {headings.map(({ id, text, depth }) => (
          <li key={id} className={depth > 1 ? "pl-3" : undefined}>
            <a
              href={`#${id}`}
              aria-current={id === activeId ? "location" : undefined}
              className="block text-gray-600 dark:text-gray-400 transition-colors hover:text-foreground
                aria-[current=location]:font-medium
                aria-[current=location]:text-purple-600 dark:aria-[current=location]:text-purple-400"
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
