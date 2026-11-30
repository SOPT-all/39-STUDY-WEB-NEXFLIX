import { getMovie, getReviews, getSimilar } from './data';
import { Arrival, TimeBar } from './timeline';

const id = '4';

export default async function MovieDetail() {
  // TODO 1. 세 요청은 서로의 결과가 필요 없습니다.
  //         지금은 한 줄씩 기다려서 약 3.3초가 걸려요. 동시에 출발시켜 약 1.5초로 줄여 보세요.
  const movie = await getMovie(id);
  const reviews = await getReviews(id);
  const similar = await getSimilar(id);

  return (
    <>
      <h3>{movie.title} <small>({movie.year})</small></h3>
      <p className="meta">리뷰 {reviews.items.length}개 · 비슷한 작품 {similar.items.join(', ')}</p>
      <TimeBar timing={movie.timing} />
      <TimeBar timing={reviews.timing} />
      <TimeBar timing={similar.timing} />
      <Arrival ms={Math.max(movie.timing.end, reviews.timing.end, similar.timing.end)} label="이 섹션 도착" />
    </>
  );
}
