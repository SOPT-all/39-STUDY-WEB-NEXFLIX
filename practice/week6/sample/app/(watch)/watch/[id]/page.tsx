import Link from "next/link";
import { notFound, unstable_rethrow } from "next/navigation";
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
    // [미션 2] notFound()는 내부적으로 특별한 에러를 던져서 동작해요.
    // 그냥 catch하면 404 신호까지 삼켜버리니까, Next.js 신호는 다시 던져요.
    unstable_rethrow(e);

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
