import Link from "next/link";
import { notFound } from "next/navigation";
import { getMovie, type Movie } from "@/lib/db";
import Frame from "@/app/_components/frame";

export default async function WatchPage({ params }: PageProps<"/watch/[id]">) {
  const { id } = await params;

  let movie: Movie;
  try {
    const found = await getMovie(id);
    if (!found) notFound();
    movie = found;
  } catch (e) {
    // TODO(미션 2): 🐛 /watch/999 로 들어가면 404가 아니라 "재생 중 문제가 생겼어요"가 떠요.
    // 로그를 남기려고 감싼 try/catch가 무엇을 삼키고 있는지 찾아서 고쳐 주세요.
    // 힌트: next/navigation 의 unstable_rethrow

    console.error("재생 실패", e);
    return <WatchFailed />;
  }

  return (
    <Frame file="app/(watch)/watch/[id]/page.tsx" kind="page">
      <h1>▶ {movie.title} 재생 중</h1>
      <Link href={`/title/${movie.id}`} className="btn">
        ← 나가기
      </Link>
    </Frame>
  );
}

function WatchFailed() {
  return (
    <Frame file="app/(watch)/watch/[id]/page.tsx (catch 블록)" kind="page">
      <h1>재생 중 문제가 생겼어요</h1>
      <p className="muted">잠시 후 다시 시도해 주세요.</p>
    </Frame>
  );
}
