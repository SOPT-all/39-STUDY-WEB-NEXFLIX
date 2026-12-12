'use server';

import { updateTag } from 'next/cache';
import { increaseLikes } from './store';

export async function likeMovie(id: string) {
  await increaseLikes(id);
  updateTag(`movie-${id}`);
}
