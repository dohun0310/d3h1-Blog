import Link from "next/link";
import { Button } from "@dohun0310/components/button";
import { blogButtonProps } from "@/lib/utils/button";

export interface CategoryOption {
  slug: string;
  label: string;
}

export default function CategoryButton({
  option,
  selected,
}: {
  option: CategoryOption;
  selected: boolean;
}) {
  return (
    <Button
      asChild
      {...blogButtonProps({
        size: "medium",
        variant: selected ? "filled" : "linear",
      })}
    >
      <Link href={option.slug ? `/category/${option.slug}` : "/"}>
        {option.label}
      </Link>
    </Button>
  );
}