'use server';

import { increaseLikes } from './store';

export async function likeMovie(id: string) {
  await increaseLikes(id);
  // TODO 3. 수정 직후 새 값을 읽도록 movie-${id} 태그를 무효화하세요.
}
