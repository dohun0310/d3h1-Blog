"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import type { SearchIndexEntry } from "@/lib/types/post";
import { useSearch } from "@/lib/contexts/search";

export default function useSearchDialog(summaries: SearchIndexEntry[]) {
  const router = useRouter();

  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const isKeyboardNav = useRef(false);

  const { isOpen, closeSearch } = useSearch();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [displayCount, setDisplayCount] = useState(6);

  const normalizedKeyword = searchKeyword.toLowerCase();

  const filteredPosts = summaries.filter((post) => {
    const excerptContent = post.excerpt.endsWith("…")
      ? post.excerpt.slice(0, -1)
      : post.excerpt;
    const content = `${excerptContent}${post.contentTail}`;

    return post.title.toLowerCase().includes(normalizedKeyword)
      || content.toLowerCase().includes(normalizedKeyword);
  });

  const displayedPosts = filteredPosts.slice(0, displayCount);
  const hasMore = filteredPosts.length > displayCount;

  const handleClose = useCallback(() => {
    closeSearch();
    setSearchKeyword("");
    setSelectedIndex(0);
    setDisplayCount(6);
  }, [closeSearch]);

  const handleSearchKeywordChange = useCallback((keyword: string) => {
    setSearchKeyword(keyword);
    setSelectedIndex(0);
    setDisplayCount(6);
  }, []);

  const navigateToPost = useCallback((slug: string) => {
    router.push(`/${slug}`);
    handleClose();
  }, [router, handleClose]);

  // 키보드 네비게이션 (ESC로 닫기는 Dialog가 처리)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          isKeyboardNav.current = true;
          setSelectedIndex((prev) =>
            prev < displayedPosts.length - 1 ? prev + 1 : prev
          );
          break;
        case "ArrowUp":
          e.preventDefault();
          isKeyboardNav.current = true;
          setSelectedIndex((prev) => (prev > 0 ? prev - 1 : 0));
          break;
        case "Enter":
          e.preventDefault();
          if (displayedPosts[selectedIndex]) {
            navigateToPost(displayedPosts[selectedIndex].slug);
          }
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, displayedPosts, selectedIndex, navigateToPost]);

  // 선택된 항목이 화면에 보이도록 스크롤
  useEffect(() => {
    itemRefs.current[selectedIndex]?.scrollIntoView({
      block: "nearest",
    });
  }, [selectedIndex]);

  const handleLoadMore = () => {
    setDisplayCount((prev) => prev + 6);
  };

  const handleMouseEnterItem = (index: number) => {
    if (isKeyboardNav.current) return;
    setSelectedIndex(index);
  };

  const handleMouseMove = () => {
    isKeyboardNav.current = false;
  };

  return {
    inputRef,
    itemRefs,
    searchKeyword,
    setSearchKeyword: handleSearchKeywordChange,
    selectedIndex,
    displayedPosts,
    hasMore,
    handleClose,
    handleLoadMore,
    handleMouseEnterItem,
    handleMouseMove,
    navigateToPost,
  };
}
