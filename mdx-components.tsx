import type { MDXComponents } from "mdx/types"
import type { ComponentPropsWithoutRef } from "react"
import Image, { type StaticImageData } from "next/image"
import { Icon } from "@dohun0310/components/icon"

type HeadingProps = ComponentPropsWithoutRef<"h1">;

// rehype-slug가 부여한 id로 앵커를 만든다 — 호버(포인터 지원 환경)에서만 노출
function HeadingAnchor({ id }: { id?: string }) {
  if (!id) return null;

  return (
    <a
      href={`#${id}`}
      aria-label="이 제목으로 이동"
      className="hidden lg:inline-flex absolute -left-7 top-1/2 -translate-y-1/2
        p-1 rounded-md text-gray-400 dark:text-gray-500
        opacity-0 transition-opacity duration-200
        group-hover:opacity-100 focus-visible:opacity-100"
    >
      <Icon name="link" className="size-5" />
    </a>
  );
}

const components: MDXComponents = {
  // Headings
  h1: ({ children, ...props }: HeadingProps) => (
    <h1 className="group relative text-2xl lg:text-[1.75rem]/snug font-bold tracking-tight mt-12 lg:mt-14 scroll-mt-20" {...props}>
      <HeadingAnchor id={props.id} />
      {children}
    </h1>
  ),
  h2: ({ children, ...props }: HeadingProps) => (
    <h2 className="group relative text-xl lg:text-2xl font-bold mt-10 lg:mt-12 scroll-mt-20" {...props}>
      <HeadingAnchor id={props.id} />
      {children}
    </h2>
  ),
  h3: ({ children, ...props }: HeadingProps) => (
    <h3 className="group relative text-lg lg:text-xl font-bold mt-8 scroll-mt-20" {...props}>
      <HeadingAnchor id={props.id} />
      {children}
    </h3>
  ),

  // Text
  p: ({ children, ...props }) => (
    <p className="text-base/[1.8] lg:text-[1.0625rem]/[1.8] mt-5" {...props}>
      {children}
    </p>
  ),
  a: ({ children, ...props }) => (
    <a
      className="text-purple-600 dark:text-purple-400 underline decoration-1 underline-offset-4
        decoration-purple-300 dark:decoration-purple-700 hover:decoration-current"
      {...props}
    >
      {children}
    </a>
  ),
  strong: ({ children, ...props }) => (
    <strong className="font-bold" {...props}>
      {children}
    </strong>
  ),
  em: ({ children, ...props }) => (
    <em className="italic" {...props}>
      {children}
    </em>
  ),

  // Blockquote
  blockquote: ({ children, ...props }) => (
    <blockquote
      className="my-6 pl-5 border-l-2 border-l-purple-600 dark:border-l-purple-400
        [&>p:first-child]:mt-0"
      {...props}
    >
      {children}
    </blockquote>
  ),

  // Lists
  ul: ({ children, ...props }) => (
    <ul
      className="mt-4 ml-5 list-disc [li_&]:mt-1"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }) => (
    <ol
      className="mt-4 ml-5 list-decimal [li_&]:mt-1"
      {...props}
    >
      {children}
    </ol>
  ),
  li: ({ children, ...props }) => (
    <li
      className="my-1 text-base/[1.8] lg:text-[1.0625rem]/[1.8]"
      {...props}
    >
      {children}
    </li>
  ),

  // Table
  // 가로 스크롤은 감싸는 div가 맡고, table은 본문 너비를 채운다
  table: ({ children, ...props }) => (
    <div className="mt-4 overflow-x-auto">
      <table
        className="w-full text-sm lg:text-base
          border border-gray-100 dark:border-gray-800
          border-collapse border-spacing-0"
        {...props}
      >
        {children}
      </table>
    </div>
  ),
  thead: ({ children, ...props }) => (
    <thead
      className="bg-foreground/5"
      {...props}
    >
      {children}
    </thead>
  ),
  th: ({ children, ...props }) => (
    <th
      className="px-4 py-2 font-bold text-left
        border-b border-gray-100 dark:border-gray-800"
      {...props}
    >
      {children}
    </th>
  ),
  td: ({ children, ...props }) => (
    <td
      className="px-4 py-2 border-b border-gray-100 dark:border-gray-800
        [tr:last-child_&]:border-b-0"
      {...props}
    >
      {children}
    </td>
  ),

  // Horizontal Rule
  hr: () => (
    <hr className="mt-3 mb-6 border-gray-100 dark:border-gray-800" />
  ),

  // Images
  // 본문의 `./` 상대 경로 이미지는 번들러가 StaticImageData로 변환
  img: ({ src, alt, ...props }: { src?: string | StaticImageData; alt?: string }) => (
    typeof src === "object" ? (
      <Image
        src={src}
        alt={alt ?? ""}
        sizes="(min-width: 60.25rem) 736px, 100vw"
        className="w-full h-auto rounded-lg"
        fetchPriority="low"
        {...props}
      />
    ) : (
      <img
        src={src}
        alt={alt}
        className="w-full h-auto rounded-lg"
        fetchPriority="low"
        {...props}
      />
    )
  )
}

export function useMDXComponents(): MDXComponents {
  return components
}