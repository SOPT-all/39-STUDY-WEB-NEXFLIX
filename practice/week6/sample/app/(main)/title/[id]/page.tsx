import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getMovie } from "@/lib/db";
import Frame from "@/app/_components/frame";
import SectionBoundary from "@/app/_components/section-boundary";
import Similar from "./similar";

export default async function TitlePage({ params }: PageProps<"/title/[id]">) {
  const { id } = await params;
  const movie = await getMovie(id);

  // [미션 1] DB에 없으면 notFound() → 가장 가까운 not-found.tsx
  // notFound()는 never를 반환해서, 아래부터 movie는 Movie 타입이에요.
  if (!movie) notFound();

  return (
    <Frame file="app/(main)/title/[id]/page.tsx" kind="page">
      <div className="detail">
        <div
          className="poster"
          style={{ background: `linear-gradient(160deg, ${movie.poster[0]}, ${movie.poster[1]})` }}
        />
        <div>
          <h1>
            {movie.title} <small className="muted">{movie.year}</small>
          </h1>
          <p>{movie.description}</p>
          <div className="chips">
            {movie.genres.map((g) => (
              <span key={g} className="chip">
                {g}
              </span>
            ))}
          </div>
          <Link href={`/watch/${movie.id}`} className="btn">
            ▶ 재생
          </Link>
        </div>
      </div>

      {/* [미션 3] 비슷한 작품만 경계로 감싸기 → 고장 나도 위의 작품 정보는 살아 있음 */}
      <SectionBoundary title="비슷한 작품">
        <h2>비슷한 작품</h2>
        <Suspense fallback={<p className="muted">불러오는 중...</p>}>
          <Similar id={movie.id} />
        </Suspense>
      </SectionBoundary>
    </Frame>
  );
}
