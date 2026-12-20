import { getMovies } from "@/lib/db";
import Frame from "../_components/frame";
import MovieCard from "../_components/movie-card";

export default async function HomePage() {
  const movies = await getMovies();

  return (
    <Frame file="app/(main)/page.tsx" kind="page">
      <h1>무엇을 볼까요? 🍿</h1>
      <div className="grid">
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </Frame>
  );
}
