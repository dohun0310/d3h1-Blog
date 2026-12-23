export interface JsonLdProps {
  data: object;
}

// JSON-LD는 script 태그 안에 직렬화된 JSON으로만 전달할 수 있다
// 값에 `</script>`가 들어가도 태그가 닫히지 않도록 `<`를 유니코드 이스케이프로 바꾼다.
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
