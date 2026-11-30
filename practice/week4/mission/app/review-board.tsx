'use client';

import useSWR from 'swr';

type Review = { author: string; text: string };

async function fetcher(url: string): Promise<Review[]> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(response.status + ' ' + response.statusText);
  return response.json();
}

export default function ReviewBoard() {
  const { data, error, isLoading } = useSWR('/api/reviews', fetcher);

  if (isLoading) return <p className="loading">리뷰 불러오는 중…</p>;
  if (error) return <p className="error" role="alert">GET /api/reviews 요청 실패 ({error.message}). TODO 3을 채워 주세요.</p>;
  return <ul>{data?.map(({ author, text }) => <li key={author}><strong>{author}</strong> {text}</li>)}</ul>;
}
