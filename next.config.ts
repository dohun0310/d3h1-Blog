import type { NextConfig } from "next";
import createMDX from "@next/mdx"

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  // 모든 글은 빌드 때 정적으로 만들어지므로 런타임에는 posts 원본을 읽지 않는다.
  // lib/utils/post.ts가 process.cwd() 기준으로 posts를 읽어서 파일 추적에 posts 전체가 들어가므로 제외한다.
  outputFileTracingExcludes: {
    "/**": ["./posts/**/*"],
  },
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // 카드가 가장 넓게 렌더되는 경우는 1열 배치의 990px이다.
    // 고밀도 화면을 감안해도 1920을 넘는 후보는 내려받히지 않는다.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    // 정적 import의 파일명은 내용 해시를 포함하므로 장기 캐시해도
    // 이미지가 변경됐을 때 이전 변환 결과와 충돌하지 않는다.
    minimumCacheTTL: 31536000
  },
  // HSTS는 TLS를 처리하는 호스트 Nginx에서 보낸다.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          // 다른 사이트가 이 블로그를 iframe으로 넣지 못하게 한다. 댓글(giscus) iframe은 이 블로그가 넣는 쪽이라 영향이 없다.
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        // giscus는 댓글 테마 CSS를 crossorigin="anonymous"로 불러오므로 giscus.app의 요청을 허용한다.
        source: "/giscus.css",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "https://giscus.app" },
        ],
      },
    ];
  },
  pageExtensions: ["ts", "tsx", "mdx"]
};

const withMDX = createMDX({
  extension: /posts\/[^/]+\/post\.mdx$/,
  options: {
    remarkPlugins: [
      "remark-gfm"
    ],
    rehypePlugins: [
      ["rehype-pretty-code", {theme: { dark: "slack-dark", light: "slack-ochin" }}],
      "rehype-mdx-import-media",
      "rehype-slug"
    ]
  }
});

export default withMDX(nextConfig);
