import { cookies } from "next/headers";

// Mutations 실습용 저장소. DB 대신 쿠키를 씀
// 새로고침해도 남고, Vercel(서버리스)에 올려도 동작함
export async function readSavedReviews(key: string): Promise<string[]> {
  const raw = (await cookies()).get(key)?.value;
  if (!raw) return [];
  try {
    return JSON.parse(decodeURIComponent(raw));
  } catch {
    return [];
  }
}

export async function saveReview(key: string, review: string) {
  const list = [...(await readSavedReviews(key)), review.slice(0, 60)].slice(
    -5,
  );
  (await cookies()).set(key, encodeURIComponent(JSON.stringify(list)), {
    path: "/",
  });
}

export async function clearSavedReviews(key: string) {
  (await cookies()).delete(key);
}
