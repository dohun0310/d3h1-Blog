"use client";

import { useSyncExternalStore } from "react";
import Giscus from "@giscus/react";
import { siteConfig } from "@/lib/data/site";

const subscribe = () => () => {};

export default function Comments() {
  // giscus는 테마 CSS를 giscus.app의 iframe에서 불러오므로 절대 주소가 필요하다.
  // DEPLOY_URL은 클라이언트 번들에 들어가지 않으므로, 지금 접속한 주소를 기준으로 public/giscus.css를 가리킨다.
  const themeUrl = useSyncExternalStore(
    subscribe,
    () => `${window.location.origin}/giscus.css`,
    () => null,
  );

  if (!themeUrl) return null;

  return (
    <Giscus
      id="comments"
      repo={siteConfig.giscus.repo}
      repoId={siteConfig.giscus.repoId}
      category={siteConfig.giscus.category}
      categoryId={siteConfig.giscus.categoryId}
      mapping="pathname"
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="bottom"
      // 블로그 색상과 글꼴에 맞춘 테마. 테마 안에서 시스템의 라이트, 다크 설정을 따른다.
      theme={themeUrl}
      lang="ko"
    />
  )
}
