import { getSimilar } from "@/lib/db";
import MovieCard from "@/app/_components/movie-card";

// 🔧 "비슷한 작품 서버 고장"을 켜면 getSimilar가 에러를 던져요.
export default async function Similar({ id }: { id: string }) {
  const movies = await getSimilar(id);

  return (
    <div className="grid">
      {movies.map((m) => (
        <MovieCard key={m.id} movie={m} />
      ))}
    </div>
  );
}
