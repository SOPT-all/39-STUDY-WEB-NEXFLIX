import { checkIsAvailable } from './data';
import Cast, { preload } from './cast';

const id = '4';

export default async function WatchSection() {
  // TODO 2. 출연진 요청은 시청 가능 여부 확인(1초)이 끝난 뒤에야 출발합니다.
  //         확인을 기다리기 전에 preload를 호출해서 출연진 요청을 0초에 출발시켜 보세요.
  const isAvailable = await checkIsAvailable(id);
  return isAvailable ? <Cast id={id} /> : null;
}
