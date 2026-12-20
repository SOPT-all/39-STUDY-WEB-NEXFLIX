import Link from "next/link";
import Frame from "@/app/_components/frame";

// [미션 1] page에서 notFound()를 부르면 이 화면 (헤더는 그대로)
export default function TitleNotFound() {
  return (
    <Frame file="app/(main)/title/[id]/not-found.tsx" kind="not-found">
      <h1>그런 작품은 없어요</h1>
      <Link href="/" className="btn">
        작품 목록으로
      </Link>
    </Frame>
  );
}
