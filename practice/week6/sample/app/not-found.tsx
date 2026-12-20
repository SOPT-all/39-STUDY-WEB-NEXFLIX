import Link from "next/link";
import Frame from "./_components/frame";

// [미션 1] 어떤 라우트와도 맞지 않는 주소 (/asdf) → 이 화면
// (main) 바깥이라 헤더가 없어요.
export default function NotFound() {
  return (
    <Frame file="app/not-found.tsx" kind="not-found">
      <h1>404 · 없는 주소예요</h1>
      <Link href="/" className="btn">
        홈으로
      </Link>
    </Frame>
  );
}
