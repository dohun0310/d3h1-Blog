import type { IconName } from "@dohun0310/components/icon";

export interface SocialLink {
  name: IconName;
  href: string;
}

export interface PolicyLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  url: string;
  name: string;
  description: string;
  author: {
    firstName: string;
    lastName: string;
    email: string;
    resume: string;
  };
  copyright: string;
  policies: PolicyLink[];
  socials: SocialLink[];
  giscus: {
    repo: `${string}/${string}`;
    repoId: string;
    category: string;
    categoryId: string;
  };
}

// next build에서 DEPLOY_URL이 없으면 canonical, sitemap, RSS가 localhost 주소로 만들어지므로 빌드를 중단한다.
// next dev와 빌드 이후의 서버 실행은 기존처럼 localhost 주소를 기본값으로 쓴다.
if (!process.env.DEPLOY_URL && process.env.NEXT_PHASE === "phase-production-build") {
  throw new Error("DEPLOY_URL 환경 변수가 없습니다. 배포할 도메인(예: blog.d3h1.com)을 지정한 뒤 다시 빌드하세요.");
}

const url = process.env.DEPLOY_URL
  ? `https://${process.env.DEPLOY_URL}`
  : 'http://localhost:3000';

export const siteConfig: SiteConfig = {
  url: url,
  name: "d3h1 Blog",
  description: "직접 만들어 보고 써 본 것들을 적습니다",
  author: {
    firstName: "도훈",
    lastName: "김",
    email: "d3h1@d3h1.com",
    resume: "https://resume.d3h1.com",
  },
  copyright: `© 2023-${new Date().getFullYear()} d3h1. 모든 권리 보유.`,
  policies: [
    { label: "이용약관", href: "https://policy.d3h1.com/terms" },
    { label: "개인정보 처리방침", href: "https://policy.d3h1.com/privacy" },
  ],
  socials: [
    { name: "instagram", href: "https://www.instagram.com/dohun0310/" },
    { name: "facebook", href: "https://www.facebook.com/dohun0310/" },
    { name: "x", href: "https://x.com/dohun0310/" },
    { name: "github", href: "https://github.com/dohun0310/" },
  ],
  giscus: {
    repo: "dohun0310/d3h1-Blog-comment",
    repoId: "R_kgDOJ-0RuA",
    category: "General",
    categoryId: "DIC_kwDOJ-0RuM4CYGS5",
  },
};

export const authorName = `${siteConfig.author.lastName}${siteConfig.author.firstName}`;
