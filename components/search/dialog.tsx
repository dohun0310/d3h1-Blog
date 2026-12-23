"use client";

import { useState, useEffect, useCallback } from "react";
import { Icon } from "@dohun0310/components/icon";
import { Dialog, DialogContent, DialogTitle } from "@dohun0310/components/dialog";
import { Button } from "@dohun0310/components/button";
import { blogButtonProps } from "@/lib/utils/button";
import PostCard from "@/components/post-card";
import type { SearchIndexEntry } from "@/lib/types/post";
import useSearchDialog from "@/lib/hooks/use-search";
import { useSearch } from "@/lib/contexts/search";

let searchDocsCache: SearchIndexEntry[] | null = null;

type LoadState = "idle" | "loaded" | "error";

export default function Search() {
  const { isOpen } = useSearch();
  const [docs, setDocs] = useState<SearchIndexEntry[]>(searchDocsCache ?? []);
  const [loadState, setLoadState] = useState<LoadState>(searchDocsCache ? "loaded" : "idle");

  const loadDocs = useCallback(async () => {
    if (searchDocsCache) {
      setDocs(searchDocsCache);
      setLoadState("loaded");
      return;
    }

    try {
      const res = await fetch("/posts");
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data: SearchIndexEntry[] = await res.json();
      searchDocsCache = data;
      setDocs(data);
      setLoadState("loaded");
    } catch {
      setLoadState("error");
    }
  }, []);

  // 다이얼로그가 처음 열릴 때 검색 인덱스 지연 로드
  useEffect(() => {
    if (!isOpen || loadState !== "idle") return;

    const timer = window.setTimeout(() => {
      void loadDocs();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [isOpen, loadState, loadDocs]);

  const {
    inputRef,
    itemRefs,
    searchKeyword,
    setSearchKeyword,
    selectedIndex,
    displayedPosts,
    hasMore,
    handleClose,
    handleLoadMore,
    handleMouseEnterItem,
    handleMouseMove,
    navigateToPost,
  } = useSearchDialog(docs);

  // ESC, 배경 클릭으로 닫힐 때 처리
  const handleOpenChange = (open: boolean) => {
    if (!open) handleClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={false}
        aria-describedby={undefined}
        // 열리면 검색어 입력란에 바로 포커스
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          inputRef.current?.focus();
        }}
        onMouseMove={handleMouseMove}
        className="block w-[95vw] lg:w-[90vw] max-w-160 sm:max-w-160
          top-1/10 lg:top-1/5 left-1/2 -translate-x-1/2 translate-y-0
          gap-0 p-0 text-foreground overflow-hidden
          data-[state=open]:animate-slide data-[state=closed]:animate-none!"
      >
        <DialogTitle className="sr-only">검색</DialogTitle>
        <div className="flex items-center gap-3 p-4
          border-b border-gray-100 dark:border-gray-800"
        >
          <Icon
            name="search"
            className="size-5"
          />
          <input
            ref={inputRef}
            type="text"
            placeholder="검색어를 입력하세요..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="flex-1 border-none outline-none
              text-sm lg:text-base
              placeholder:text-gray-500 dark:placeholder:text-gray-400"
          />
          <kbd className="text-xxs lg:text-xs rounded-sm px-2 py-1
            bg-foreground/5 text-gray-500 dark:text-gray-400
            select-none"
          >
            ESC
          </kbd>
        </div>

        {loadState === "error" && (
          <div className="flex flex-col items-center gap-3 px-4 py-6">
            <p className="text-xs lg:text-sm text-center">
              문제가 발생했습니다
            </p>
            <Button onClick={loadDocs} {...blogButtonProps({ size: "small" })}>
              다시 시도
            </Button>
          </div>
        )}

        {loadState === "loaded" && searchKeyword && (
          <div className="max-h-50 overflow-auto">
            {displayedPosts.length > 0 ? (
              <>
                {displayedPosts.map((post, index) => (
                  <button
                    key={post.slug}
                    ref={(el) => { itemRefs.current[index] = el; }}
                    className={`w-full flex items-center gap-4 px-4 py-3
                      border-none text-left cursor-pointer hover:bg-foreground/5
                      ${index === selectedIndex ? "bg-foreground/5" : ""}`}
                    onClick={() => navigateToPost(post.slug)}
                    onMouseEnter={() => handleMouseEnterItem(index)}
                  >
                    <PostCard
                      post={post}
                      variant="compact"
                    />
                  </button>
                ))}
                {hasMore && (
                  <div className="flex justify-center p-4
                    border-t border-gray-100 dark:border-gray-800"
                  >
                    <Button
                      onClick={handleLoadMore}
                      {...blogButtonProps({ size: "medium" })}
                    >
                      더보기
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <p className="text-xs lg:text-sm px-4 py-6 text-center"
              >
                검색 결과가 없습니다
              </p>
            )}
          </div>
        )}

        <div className="hidden lg:flex gap-4 px-3 py-4 select-none
          bg-foreground/5 border-t border-gray-100 dark:border-gray-800"
        >
          <div className="flex items-center gap-1
            text-xxs lg:text-xs text-gray-500 dark:text-gray-400"
          >
            <kbd>↑</kbd>
            <kbd>↓</kbd>
            <span>이동</span>
          </div>
          <div className="flex items-center gap-1
            text-xxs lg:text-xs text-gray-500 dark:text-gray-400"
          >
            <kbd>↵</kbd>
            <span>선택</span>
          </div>
          <div className="flex items-center gap-1
            text-xxs lg:text-xs text-gray-500 dark:text-gray-400"
          >
            <kbd>ESC</kbd>
            <span>닫기</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
