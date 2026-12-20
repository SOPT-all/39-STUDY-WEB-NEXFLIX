import Link from "next/link";
import { Suspense } from "react";
import { getMovie } from "@/lib/db";
import Frame from "@/app/_components/frame";
import SectionBoundary from "@/app/_components/section-boundary";
import Similar from "./similar";

export default async function TitlePage({ params }: PageProps<"/title/[id]">) {
  const { id } = await params;
  const movie = await getMovie(id);

  // TODO(미션 1): DB에 없으면 notFound()를 호출하고, 같은 폴더에 not-found.tsx를 만들어 주세요.
  // 지금은 page 안에서 문구만 보여주고 있어요.
  if (!movie) {
    return (
      <Frame file="app/(main)/title/[id]/page.tsx" kind="page">
        <p>작품 정보가 없어요.</p>
      </Frame>
    );
  }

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

      {/* [미션 3] 비슷한 작품은 SectionBoundary로 감싸 두었어요. 경계 자체를 완성해 주세요! */}
      <SectionBoundary title="비슷한 작품">
        <h2>비슷한 작품</h2>
        <Suspense fallback={<p className="muted">불러오는 중...</p>}>
          <Similar id={movie.id} />
        </Suspense>
      </SectionBoundary>
    </Frame>
  );
}
