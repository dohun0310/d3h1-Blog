import Image from "next/image";
import profile from "@/public/profile.jpg";
import { siteConfig, authorName } from "@/lib/data/site";

const linkClassName = "py-2 font-medium text-purple-600 dark:text-purple-400 hover:underline";

export default function PostAuthor({ className }: { className: string }) {
  return (
    <div className={className}>
      <span className="block shrink-0 size-22 lg:size-24 overflow-hidden rounded-xl">
        {/* 원본에서는 인물이 작게 보이므로 상반신이 보이도록 확대한다. 이름이 옆에 있으므로 alt는 비워 둔다. */}
        <Image
          src={profile.src}
          alt=""
          width={224}
          height={224}
          className="size-full scale-[2.33] origin-[48.8%_54.8%]"
        />
      </span>
      <div>
        <p className="text-lg lg:text-base font-bold">{authorName}</p>
        <p className="flex gap-5 text-sm">
          <a
            href={siteConfig.author.resume}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
          >
            이력서
          </a>
          <a href={`mailto:${siteConfig.author.email}`} className={linkClassName}>
            이메일
          </a>
        </p>
      </div>
    </div>
  );
}
