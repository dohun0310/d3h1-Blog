import sharp from "sharp";
import { getPostList } from "@/lib/posts/service";
import { readTeaserPath } from "@/lib/utils/post";

// 링크 미리보기용 이미지는 원본 티저(최대 수 MB, 8160px)를 그대로 쓰지 않고
// 빌드 때 16:9 JPEG로 줄여서 만든다. 카카오 스크랩이 JPG와 PNG만 지원하므로 JPEG로 고정한다.
export const size = { width: 1200, height: 675 };
export const contentType = "image/jpeg";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getPostList().then((posts) => posts.map(({ slug }) => ({ slug })));
}

export default async function OpengraphImage({
  params
}: { params: Promise<{
  slug: string
}> }) {
  const { slug } = await params;
  // 일부 원본(Review-Samsung-Gangnam)은 libjpeg 경고가 나지만 정상적으로 디코딩되므로 경고로 중단하지 않는다.
  const image = await sharp(await readTeaserPath(slug), { failOn: "error" })
    .rotate()
    .resize(size.width, size.height, { fit: "cover" })
    .flatten({ background: "#FFFFFF" })
    .jpeg({ quality: 80, mozjpeg: true })
    .toBuffer();

  return new Response(new Uint8Array(image), {
    headers: { "Content-Type": contentType },
  });
}
