export type Movie = {
  id: string;
  title: string;
  genre: string;
  description: string;
  likes: number;
};

export type MovieRead = Movie & {
  readNumber: number;
};

const initialMovies: Record<string, Movie> = {
  parasite: {
    id: 'parasite',
    title: '기생충',
    genre: '드라마 · 스릴러',
    description: '전원 백수인 기택네 장남 기우가 고액 과외 면접을 보러 가면서 시작되는 이야기',
    likes: 120,
  },
  inception: {
    id: 'inception',
    title: '인셉션',
    genre: 'SF · 액션',
    description: '타인의 꿈에 들어가 생각을 훔치는 특수 보안요원의 마지막 임무',
    likes: 98,
  },
  interstellar: {
    id: 'interstellar',
    title: '인터스텔라',
    genre: 'SF · 드라마',
    description: '인류의 미래를 찾아 우주로 떠나는 탐험가들의 여정',
    likes: 143,
  },
};

type RuntimeStore = {
  movies: Record<string, Movie>;
  reads: number;
};

const runtime = globalThis as typeof globalThis & { __week5CacheStore?: RuntimeStore };

function getStore() {
  runtime.__week5CacheStore ??= {
    movies: structuredClone(initialMovies),
    reads: 0,
  };
  return runtime.__week5CacheStore;
}

export async function readMovie(id: string): Promise<MovieRead> {
  await new Promise((resolve) => setTimeout(resolve, 350));
  const store = getStore();
  const movie = store.movies[id] ?? store.movies.parasite;
  store.reads += 1;
  return {
    ...movie,
    readNumber: store.reads,
  };
}

export async function increaseLikes(id: string) {
  const store = getStore();
  const movie = store.movies[id] ?? store.movies.parasite;
  movie.likes += 1;
}
