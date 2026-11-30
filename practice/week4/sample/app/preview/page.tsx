import { Suspense } from "react";
import { connection } from "next/server";
import {
  checkIsAvailable,
  getDirectorWorks,
  getCast,
  getMovie,
  getMovieCached,
  getReviews,
  getSimilar,
  preloadCast,
  startTimer,
} from "../data";
import { Arrival, Loading, TimeBar } from "../timeline";
import {
  MoviePanelEffect,
  MoviePanelUse,
  ReviewBoard,
  SharedReviews,
} from "./client";
import {
  addReview,
  addReviewSilently,
  addReviewSlowly,
  addReviewWithState,
  clearReviews,
} from "../actions";
import { readSavedReviews } from "../review-store";
import {
  ClientReviewForm,
  SameComponentReviewForm,
  SplitReviewForm,
  StatefulReviewForm,
} from "./mutations";

const ID = "4";

// Mutations 실습: 쿠키에 저장된 리뷰 목록
async function SavedReviews({ storeKey }: { storeKey: string }) {
  const reviews = await readSavedReviews(storeKey);
  return (
    <section className="saved-reviews">
      <div className="saved-head">
        <h3>저장된 리뷰 {reviews.length}개</h3>
        <form action={clearReviews.bind(null, storeKey)}>
          <button className="text-button">지우기</button>
        </form>
      </div>
      {reviews.length ? (
        <ul className="names">
          {reviews.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      ) : (
        <p className="loading">아직 없습니다.</p>
      )}
    </section>
  );
}

async function DirectorWorks({ directorId }: { directorId: string }) {
  const works = await getDirectorWorks(directorId);
  return (
    <section>
      <h3>감독의 다른 작품</h3>
      <ul className="names">
        {works.items.map((title) => (
          <li key={title}>{title}</li>
        ))}
      </ul>
      <TimeBar timing={works.timing} />
    </section>
  );
}

async function Cast({ id }: { id: string }) {
  const cast = await getCast(id);
  return (
    <section>
      <h3>출연진</h3>
      <ul className="names">
        {cast.items.map((title) => (
          <li key={title}>{title}</li>
        ))}
      </ul>
      <TimeBar timing={cast.timing} />
      <Arrival ms={cast.timing.end} label="출연진 도착" />
    </section>
  );
}

async function MovieCard({
  place,
  cached,
}: {
  place: string;
  cached: boolean;
}) {
  const movie = await (cached ? getMovieCached : getMovie)(ID);
  return (
    <section className="mini-card">
      <h3>{place}</h3>
      <p>{movie.title}</p>
      <TimeBar timing={movie.timing} />
    </section>
  );
}

export default async function Preview({
  searchParams,
}: {
  searchParams: Promise<{
    mission?: string;
    block?: string;
    exercise?: string;
  }>;
}) {
  const { mission, block } = await searchParams;
  const added = block === "1";

  // 미리보기는 매번 새로 요청해서 실제 시간을 잽니다.
  await connection();
  startTimer();

  if (mission === "parallel") {
    let movie, reviews, similar;
    if (added) {
      [movie, reviews, similar] = await Promise.all([
        getMovie(ID),
        getReviews(ID),
        getSimilar(ID),
      ]);
    } else {
      movie = await getMovie(ID);
      reviews = await getReviews(ID);
      similar = await getSimilar(ID);
    }
    return (
      <main className="result">
        <h2>
          {movie.title} <small>({movie.year})</small>
        </h2>
        <p className="meta">
          리뷰 {reviews.items.length}개 · 비슷한 작품 {similar.items.join(", ")}
        </p>
        <div className="timeline">
          <TimeBar timing={movie.timing} />
          <TimeBar timing={reviews.timing} />
          <TimeBar timing={similar.timing} />
        </div>
        <Arrival
          ms={Math.max(
            movie.timing.end,
            reviews.timing.end,
            similar.timing.end,
          )}
        />
      </main>
    );
  }

  if (mission === "sequential") {
    const movie = await getMovie(ID);
    if (added) {
      return (
        <main className="result">
          <h2>{movie.title}</h2>
          <TimeBar timing={movie.timing} />
          <Arrival ms={movie.timing.end} label="제목 도착" />
          <Suspense fallback={<Loading label="감독의 다른 작품" />}>
            <DirectorWorks directorId={movie.directorId} />
          </Suspense>
        </main>
      );
    }
    const works = await getDirectorWorks(movie.directorId);
    return (
      <main className="result">
        <h2>{movie.title}</h2>
        <TimeBar timing={movie.timing} />
        <Arrival ms={works.timing.end} label="제목 도착" />
        <section>
          <h3>감독의 다른 작품</h3>
          <ul className="names">
            {works.items.map((title) => (
              <li key={title}>{title}</li>
            ))}
          </ul>
          <TimeBar timing={works.timing} />
        </section>
      </main>
    );
  }

  if (mission === "preload") {
    if (added) preloadCast(ID);
    const availability = await checkIsAvailable(ID);
    return (
      <main className="result">
        <h2>시청하기</h2>
        <TimeBar timing={availability.timing} />
        {availability.available ? <Cast id={ID} /> : null}
      </main>
    );
  }

  if (mission === "dedupe") {
    return (
      <main className="result">
        <h2>같은 영화 정보를 쓰는 두 컴포넌트</h2>
        <div className="mini-grid">
          <Suspense fallback={<Loading label="헤더" />}>
            <MovieCard place="헤더" cached={added} />
          </Suspense>
          <Suspense fallback={<Loading label="사이드바" />}>
            <MovieCard place="사이드바" cached={added} />
          </Suspense>
        </div>
      </main>
    );
  }

  if (mission === "swr") {
    return (
      <main className="result">
        <h2>{added ? "useSWR로 같은 키 읽기" : "각자 useEffect로 요청하기"}</h2>
        <SharedReviews mode={added ? "swr" : "effect"} />
      </main>
    );
  }

  if (mission === "use-promise") {
    return (
      <main className="result">
        <h2>
          {added
            ? "서버에서 출발시키고 use()로 받기"
            : "Client Component에서 useEffect로 요청하기"}
        </h2>
        {added ? (
          <Suspense fallback={<Loading label="영화 정보와 리뷰" />}>
            <MoviePanelUse movie={getMovie(ID)} reviews={getReviews(ID)} />
          </Suspense>
        ) : (
          <MoviePanelEffect />
        )}
      </main>
    );
  }

  if (mission === "route-handler") {
    return (
      <main className="result">
        <h2>GET /api/reviews</h2>
        <ReviewBoard url={added ? "/api/reviews" : "/api/reviews?mode=empty"} />
      </main>
    );
  }

  // Data Mutations
  // 기본 상태와 블록 추가 미리보기의 리뷰가 섞이지 않게 key를 나눔
  const storeKey = `lab-${mission}-${added ? 1 : 0}`;

  if (mission === "form") {
    return (
      <main className="result">
        <h2>
          {added ? "form action에 Server Action 연결" : "onSubmit + useState"}
        </h2>
        {added ? (
          <>
            {/* 서버 컴포넌트의 form이라 JS 없이도 POST로 제출됨 */}
            <form
              action={addReview.bind(null, storeKey)}
              className="review-form"
            >
              <input
                name="review"
                placeholder="한 줄 리뷰"
                autoComplete="off"
              />
              <button className="run">등록</button>
            </form>
            <SavedReviews storeKey={storeKey} />
          </>
        ) : (
          <ClientReviewForm />
        )}
      </main>
    );
  }

  if (mission === "action-state") {
    return (
      <main className="result">
        <h2>
          {added
            ? "useActionState로 결과 돌려받기"
            : "form action (반환값 없음)"}
        </h2>
        <p className="loading">5자 이상만 저장됩니다. 짧게도 한번 써 보세요.</p>
        {added ? (
          <StatefulReviewForm
            action={addReviewWithState.bind(null, storeKey)}
          />
        ) : (
          <form
            action={addReviewSilently.bind(null, storeKey)}
            className="review-form"
          >
            <input name="review" placeholder="한 줄 리뷰" autoComplete="off" />
            <button className="run">등록</button>
          </form>
        )}
        <SavedReviews storeKey={storeKey} />
      </main>
    );
  }

  if (mission === "form-status") {
    const action = addReviewSlowly.bind(null, storeKey);
    return (
      <main className="result">
        <h2>
          {added
            ? "자식 SubmitButton에서 useFormStatus"
            : "form을 그리는 컴포넌트에서 useFormStatus"}
        </h2>
        <p className="loading">저장하는 데 1.5초 걸립니다.</p>
        {added ? (
          <SplitReviewForm action={action} />
        ) : (
          <SameComponentReviewForm action={action} />
        )}
        <SavedReviews storeKey={storeKey} />
      </main>
    );
  }

  return (
    <main className="result">
      <p>선택한 실습이 없습니다.</p>
    </main>
  );
}
