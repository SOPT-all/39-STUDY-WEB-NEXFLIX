import { Suspense } from 'react';
import { connection } from 'next/server';
import { startTimer } from './data';
import MovieDetail from './movie-detail';
import WatchSection from './watch-section';
import ReviewBoard from './review-board';

export default async function Page() {
  await connection();
  startTimer();

  return (
    <main className="lab">
      <header className="page-heading">
        <p className="series">넥플릭스 4주차 · 사전 과제</p>
        <h1>코드 채우기</h1>
        <p>막대는 각 요청이 출발하고 끝난 시점이에요. 새로고침할 때마다 다시 잽니다.</p>
      </header>
      <div className="concepts">
        <section className="panel">
          <h2>1. 워터폴 고치기</h2>
          <p className="todo">app/movie-detail.tsx · 목표: 약 1.5초</p>
          <Suspense fallback={<p className="loading">영화 상세 불러오는 중…</p>}>
            <MovieDetail />
          </Suspense>
        </section>
        <section className="panel">
          <h2>2. 미리 불러오기</h2>
          <p className="todo">app/watch-section.tsx · 목표: 출연진 막대가 0초에서 출발</p>
          <Suspense fallback={<p className="loading">출연진 불러오는 중…</p>}>
            <WatchSection />
          </Suspense>
        </section>
        <section className="panel">
          <h2>3. Route Handler 만들기</h2>
          <p className="todo">app/api/reviews/route.ts · 목표: 리뷰 목록 표시</p>
          <ReviewBoard />
        </section>
      </div>
    </main>
  );
}
