import { cache } from 'react';
import { cacheLife, cacheTag } from 'next/cache';
import { readMovie } from './store';

export const getFreshMovie = readMovie;

// Request Memoization: 같은 서버 렌더링 안에서 같은 인자의 결과를 공유합니다.
export const getMoviePerRequest = cache(readMovie);

// Server Cache: 서버 요청이 끝난 뒤에도 결과를 재사용합니다.
export async function getMovieCached(id: string) {
  'use cache';
  cacheLife({ stale: 30, revalidate: 10, expire: 60 });
  cacheTag(`movie-${id}`);
  return readMovie(id);
}
