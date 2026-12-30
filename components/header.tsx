"use client"

import Link from "next/link";
import { Logo } from "@dohun0310/components/logo";
import { Icon } from "@dohun0310/components/icon";
import { Button } from "@dohun0310/components/button";
import { useSearch } from "@/lib/contexts/search";

export default function Header() {
  const { openSearch } = useSearch();

  return (
    <header className="fixed top-0 left-0 z-20 w-full h-15 lg:h-16 bg-background
      border-b border-gray-100 dark:border-gray-800"
    >
      <div className="mx-auto w-full max-w-256 h-full px-5 flex items-center justify-between">
        <Link href="/" aria-label="d3h1 Blog 홈">
          <Logo className="h-8" />
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={openSearch}
          aria-label="검색"
          className="-mr-2"
        >
          <Icon name="search" className="size-5 fill-foreground" />
        </Button>
      </div>
    </header>
  );
}
