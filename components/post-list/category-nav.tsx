import Link from "next/link";
import { categories, ALL_CATEGORY_LABEL } from "@/lib/data/categories";

const options = [
  { href: "/", label: ALL_CATEGORY_LABEL },
  ...categories.map(({ slug, label }) => ({ href: `/category/${slug}`, label })),
];

export default function CategoryNav({ selected }: { selected: string }) {
  return (
    <nav aria-label="글 분류" className="flex gap-6 border-b border-gray-100 dark:border-gray-800">
      {options.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={label === selected ? "page" : undefined}
          className="-mb-px py-3 border-b-2 border-transparent font-medium
            text-gray-600 dark:text-gray-400 transition-colors hover:text-foreground
            aria-[current=page]:border-purple-600 dark:aria-[current=page]:border-purple-400
            aria-[current=page]:text-foreground"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
