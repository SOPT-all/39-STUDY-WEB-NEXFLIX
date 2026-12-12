import { readMovie } from './store';

export const getFreshMovie = readMovie;

// TODO 1. React의 cache로 readMovie를 감싸 같은 렌더링의 중복 요청을 합쳐보세요.
export const getMoviePerRequest = readMovie;

export async function getMovieCached(id: string) {
  // TODO 2. 이 함수에 'use cache'를 적용하세요.
  // cacheLife로 수명을 정하고 cacheTag(`movie-${id}`)로 태그도 붙여보세요.
  return readMovie(id);
}
