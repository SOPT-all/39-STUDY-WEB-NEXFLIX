import { getCast } from './data';
import { Arrival, TimeBar } from './timeline';

/** 결과를 기다리지 않고 출연진 요청만 먼저 출발시킵니다. (getCast는 React.cache로 감싸져 있어요) */
export const preload = (id: string) => {
  void getCast(id);
};

export default async function Cast({ id }: { id: string }) {
  const cast = await getCast(id);
  return (
    <>
      <ul>{cast.items.map((title) => <li key={title}>{title}</li>)}</ul>
      <TimeBar timing={cast.timing} />
      <Arrival ms={cast.timing.end} label="출연진 도착" />
    </>
  );
}
