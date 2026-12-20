import Link from "next/link";
import type { Movie } from "@/lib/db";

// 포스터 카드: 작품마다 정해둔 두 가지 색으로 포스터 느낌을 내요.
export default function MovieCard({ movie }: { movie: Movie }) {
  const [from, to] = movie.poster;

  return (
    <Link
      href={`/title/${movie.id}`}
      className="card"
      style={{ background: `linear-gradient(160deg, ${from}, ${to})` }}
    >
      <strong>{movie.title}</strong>
      <small>
        {movie.year} · {movie.genres.join(", ")}
      </small>
    </Link>
  );
}
