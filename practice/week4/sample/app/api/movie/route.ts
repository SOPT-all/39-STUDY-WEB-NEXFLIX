import { readMovie } from '../../data';

// 브라우저(Client Component)가 부르는 주소: GET /api/movie
export async function GET() {
  const movie = await readMovie();
  return Response.json(movie);
}
