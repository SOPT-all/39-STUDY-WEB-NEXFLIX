import { Suspense } from 'react';
import { getFreshMovie, getMovieCached, getMoviePerRequest } from './data';
import { likeMovie } from './actions';
import type { MovieRead } from './store';

function Result({ movie }: { movie: MovieRead }) {
  return (
    <dl className="result">
      <div><dt>결과</dt><dd>{movie.title} · 좋아요 {movie.likes}</dd></div>
      <div><dt>실제 데이터 읽기</dt><dd>#{movie.readNumber}</dd></div>
    </dl>
  );
}

async function FreshResult() {
  const movie = await getFreshMovie('parasite');
  return <Result movie={movie} />;
}

async function MemoizedResult() {
  const first = await getMoviePerRequest('parasite');
  const second = await getMoviePerRequest('parasite');
  return (
    <div className="pair">
      <Result movie={first} />
      <Result movie={second} />
    </div>
  );
}

async function CachedResult() {
  const first = await getMovieCached('parasite');
  const second = await getMovieCached('parasite');
  return (
    <>
      <div className="pair">
        <Result movie={first} />
        <Result movie={second} />
      </div>
      <form action={likeMovie.bind(null, 'parasite')}>
        <button type="submit">좋아요 +1 후 캐시 갱신</button>
      </form>
    </>
  );
}

function LoadingResult() {
  return <div className="loading">서버에서 데이터를 읽는 중…</div>;
}

export function CacheLab() {
  return (
    <div className="lab-grid">
      <section className="panel fresh">
        <p className="step">1</p>
        <h2>그냥 호출</h2>
        <p>호출할 때마다 새로 읽습니다.</p>
        <Suspense fallback={<LoadingResult />}><FreshResult /></Suspense>
      </section>

      <section className="panel memo">
        <p className="step">2</p>
        <h2>한 요청 안에서 기억</h2>
        <p>TODO 1을 해결하면 두 번호가 같아집니다.</p>
        <Suspense fallback={<LoadingResult />}><MemoizedResult /></Suspense>
      </section>

      <section className="panel cached">
        <p className="step">3</p>
        <h2>다음 요청까지 기억</h2>
        <p>TODO 2·3으로 저장하고 수정 후 갱신합니다.</p>
        <Suspense fallback={<LoadingResult />}><CachedResult /></Suspense>
      </section>
    </div>
  );
}
