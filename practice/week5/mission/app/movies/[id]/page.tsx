import Link from 'next/link';
import { Suspense } from 'react';
import { getMovieCached } from '../../data';

async function MovieDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const movie = await getMovieCached(id);

  return (
    <article className="detail-card">
      <p className="eyebrow">영화 상세</p>
      <h1>{movie.title}</h1>
      <p className="genre">{movie.genre}</p>
      <p>{movie.description}</p>
      <dl className="result">
        <div><dt>좋아요</dt><dd>{movie.likes}</dd></div>
        <div><dt>데이터 읽기</dt><dd>#{movie.readNumber}</dd></div>
      </dl>
    </article>
  );
}

export default function MoviePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="detail-page">
      <Link className="back" href="/">← 실습으로 돌아가기</Link>
      <Suspense fallback={<div className="loading">영화 정보를 불러오는 중…</div>}>
        <MovieDetails params={params} />
      </Suspense>
    </main>
  );
}
