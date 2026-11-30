'use client';

import { use, useEffect, useState } from 'react';
import useSWR from 'swr';
import { TimeBar } from '../timeline';
import type { Timing } from '../data';

type Review = { author: string; text: string };
type Movie = { title: string; year: number };
type Fetched<T> = { body: T; timing: Timing };

// 이 미리보기(iframe) 안에서 브라우저가 보낸 요청 수를 셉니다.
let requestCount = 0;

/** 요청을 보내고, 브라우저 기준으로 언제 출발해서 언제 끝났는지 함께 돌려줍니다. */
async function fetcher<T>(url: string, label = url.split('?')[0]): Promise<Fetched<T>> {
  const request = ++requestCount;
  const start = performance.now();
  const response = await fetch(url);
  const body = await response.json();
  if (!response.ok) throw new Error(body.error ?? '요청에 실패했습니다.');
  return { body, timing: { label, start: Math.round(start), end: Math.round(performance.now()), request } };
}

function useEffectFetch<T>(url: string | null, label?: string) {
  const [data, setData] = useState<Fetched<T> | null>(null);
  useEffect(() => {
    if (!url) return;
    let ignore = false;
    fetcher<T>(url, label).then((result) => {
      if (!ignore) setData(result);
    });
    return () => {
      ignore = true;
    };
  }, [url, label]);
  return data;
}

function ReviewItems({ items }: { items: Review[] }) {
  return <ul className="names">{items.map(({ author, text }) => <li key={author}><strong>{author}</strong> {text}</li>)}</ul>;
}

/* ───────── SWR 실습: 두 컴포넌트가 같은 API를 읽을 때 ───────── */

function useReviews(mode: 'effect' | 'swr') {
  const effectData = useEffectFetch<Review[]>(mode === 'effect' ? '/api/reviews' : null);
  const { data: swrData } = useSWR(mode === 'swr' ? '/api/reviews' : null, (url: string) => fetcher<Review[]>(url));
  return mode === 'effect' ? effectData : swrData;
}

function ReviewCount({ mode }: { mode: 'effect' | 'swr' }) {
  const data = useReviews(mode);
  return (
    <section className="mini-card">
      <h3>리뷰 수</h3>
      {data ? <><p className="big-number">{data.body.length}개</p><TimeBar timing={data.timing} tone="browser" /></> : <p className="loading">불러오는 중…</p>}
    </section>
  );
}

function ReviewList({ mode }: { mode: 'effect' | 'swr' }) {
  const data = useReviews(mode);
  return (
    <section className="mini-card">
      <h3>리뷰 목록</h3>
      {data ? <><ReviewItems items={data.body} /><TimeBar timing={data.timing} tone="browser" /></> : <p className="loading">불러오는 중…</p>}
    </section>
  );
}

export function SharedReviews({ mode }: { mode: 'effect' | 'swr' }) {
  return (
    <div className="mini-grid">
      <ReviewCount mode={mode} />
      <ReviewList mode={mode} />
    </div>
  );
}

/* ───────── use() 실습: 브라우저 워터폴 vs 서버에서 출발 ───────── */

function ReviewsEffect() {
  const reviews = useEffectFetch<Review[]>('/api/reviews', '리뷰');
  if (!reviews) return <p className="loading">리뷰 불러오는 중…</p>;
  return <><ReviewItems items={reviews.body} /><TimeBar timing={reviews.timing} tone="browser" note="브라우저에서 출발" /></>;
}

/** 부모가 영화 정보를 받은 뒤에야 자식(리뷰)이 그려지고, 그때 자식의 요청이 출발합니다. */
export function MoviePanelEffect() {
  const movie = useEffectFetch<Movie>('/api/movie', '영화 정보');
  if (!movie) return <p className="loading">영화 정보 불러오는 중…</p>;
  return (
    <>
      <h3>{movie.body.title}</h3>
      <TimeBar timing={movie.timing} tone="browser" note="브라우저에서 출발" />
      <ReviewsEffect />
    </>
  );
}

/** 서버가 이미 출발시킨 두 요청(Promise)을 use()로 받습니다. */
export function MoviePanelUse({ movie, reviews }: {
  movie: Promise<Movie & { timing: Timing }>;
  reviews: Promise<{ items: Review[]; timing: Timing }>;
}) {
  const movieData = use(movie);
  const reviewData = use(reviews);
  return (
    <>
      <h3>{movieData.title}</h3>
      <TimeBar timing={movieData.timing} note="서버에서 출발" />
      <ReviewItems items={reviewData.items} />
      <TimeBar timing={reviewData.timing} note="서버에서 출발" />
    </>
  );
}

/* ───────── 과제 3: 내가 만든 GET /api/reviews를 SWR로 불러오기 ───────── */

export function ReviewBoard({ url }: { url: string }) {
  const { data, error, isLoading } = useSWR(url, (key: string) => fetcher<Review[]>(key, '리뷰 API'));
  if (isLoading) return <p className="loading">리뷰 불러오는 중…</p>;
  if (error) return <p className="preview-error" role="alert">GET {url.split('?')[0]} 요청 실패: {error.message}</p>;
  if (!data) return null;
  return <><ReviewItems items={data.body} /><TimeBar timing={data.timing} tone="browser" /></>;
}
