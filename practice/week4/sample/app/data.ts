import { cache } from 'react';

export const members = ['이채원', '강효정', '공기훈', '심민식', '최효비', '이해니', '조예슬', '황유림', '남주형'];

export type Timing = { label: string; start: number; end: number; request: number };

// 요청 하나(페이지 렌더링 한 번) 동안만 유지되는 기록장입니다.
// React.cache는 요청마다 새로 만들어지므로, 다른 사람의 새로고침과 섞이지 않습니다.
const getRun = cache(() => ({ startedAt: Date.now(), count: 0 }));

/** 페이지 맨 위에서 호출해 시간을 재기 시작합니다. */
export function startTimer() {
  getRun();
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

async function timed<T>(label: string, ms: number, value: T): Promise<T & { timing: Timing }> {
  const run = getRun();
  const request = ++run.count;
  const start = Date.now() - run.startedAt;
  await wait(ms);
  return { ...value, timing: { label, start, end: Date.now() - run.startedAt, request } };
}

export const delays = { movie: 800, reviews: 1500, similar: 1000, director: 1200, available: 1000, cast: 1500 };

export const movie = {
  id: '4',
  title: '기생충',
  year: 2019,
  directorId: 'bong-joon-ho',
  director: '봉준호',
};

export const reviews = [
  { author: '이채원', text: 'await 하나 지웠을 뿐인데 2초가 빨라졌어요.' },
  { author: '강효정', text: '워터폴이 이렇게 무서운 거였다니..' },
  { author: '심민식', text: '다음 편 Data Mutations도 기대됩니다.' },
  { author: '조예슬', text: 'Promise.all, 이제 안 까먹을 듯' },
];

export const similarMovies = ['올드보이', '버닝', '헤어질 결심'];
export const directorWorks = ['살인의 추억', '괴물', '마더'];
export const cast = ['송강호', '이선균', '조여정', '최우식', '박소담'];

export const getMovie = (id: string) => timed('영화 정보', delays.movie, { ...movie, id });
export const getReviews = (id: string) => timed('리뷰', delays.reviews, { id, items: reviews });
export const getSimilar = (id: string) => timed('비슷한 작품', delays.similar, { id, items: similarMovies });
export const getDirectorWorks = (directorId: string) =>
  timed('감독의 다른 작품', delays.director, { directorId, items: directorWorks });
export const checkIsAvailable = (id: string) => timed('시청 가능 여부', delays.available, { id, available: true });

/** 같은 요청 안에서 같은 id로 여러 번 불러도 한 번만 실행됩니다. */
export const getMovieCached = cache(getMovie);
export const getCast = cache((id: string) => timed('출연진', delays.cast, { id, items: cast }));

export function preloadCast(id: string) {
  void getCast(id);
}

/** Route Handler에서 쓰는 리뷰 조회 (타이밍 기록 없이 지연만 줍니다) */
export async function readReviews() {
  await wait(delays.reviews);
  return reviews;
}

/** Route Handler에서 쓰는 영화 정보 조회 */
export async function readMovie() {
  await wait(delays.movie);
  return movie;
}
