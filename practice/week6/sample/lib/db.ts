import { cookies } from "next/headers";
import { cookieName, type BreakKey } from "./break";

// 🗄️ 가짜 DB: 실제 서버처럼 일부러 조금씩 늦게 응답해요.

export type Movie = {
  id: string;
  title: string;
  year: number;
  genres: string[];
  description: string;
  poster: [string, string]; // 포스터 그라데이션 색
  similarIds: string[];
};

const movies: Movie[] = [
  {
    id: "1",
    title: "새벽 세 시의 편의점",
    year: 2024,
    genres: ["드라마", "힐링"],
    description: "매일 새벽 세 시, 같은 컵라면을 사 가는 손님. 야간 알바생은 그 손님의 사연이 궁금해지기 시작한다.",
    poster: ["#1e3a8a", "#0f172a"],
    similarIds: ["5", "7"],
  },
  {
    id: "2",
    title: "마지막 지하철",
    year: 2023,
    genres: ["스릴러"],
    description: "막차에 탄 승객은 일곱 명. 그런데 다음 역에 도착할 때마다 한 명씩 사라진다.",
    poster: ["#7f1d1d", "#111827"],
    similarIds: ["6", "4"],
  },
  {
    id: "3",
    title: "고양이 탐정 단팥",
    year: 2025,
    genres: ["코미디", "애니메이션"],
    description: "동네 생선가게에서 고등어가 사라졌다! 낮잠이 취미인 고양이 단팥이 마지못해 수사에 나선다.",
    poster: ["#d97706", "#78350f"],
    similarIds: ["8", "1"],
  },
  {
    id: "4",
    title: "궤도 이탈",
    year: 2022,
    genres: ["SF", "스릴러"],
    description: "지구로 돌아오던 우주선이 궤도를 벗어났다. 남은 산소는 72시간, 통신은 끊겼다.",
    poster: ["#0e7490", "#020617"],
    similarIds: ["8", "2"],
  },
  {
    id: "5",
    title: "서울, 비가 그친 후",
    year: 2021,
    genres: ["로맨스", "드라마"],
    description: "장마가 끝나는 날 다시 만나자던 약속. 10년 만에 비가 그친 서울에서 두 사람이 마주친다.",
    poster: ["#6d28d9", "#1e1b4b"],
    similarIds: ["1", "7"],
  },
  {
    id: "6",
    title: "검은 숲의 기록",
    year: 2020,
    genres: ["공포"],
    description: "실종된 탐사대가 남긴 캠코더 한 대. 마지막 영상에는 숲속에서 들려오는 노랫소리가 담겨 있다.",
    poster: ["#14532d", "#030712"],
    similarIds: ["2", "4"],
  },
  {
    id: "7",
    title: "한 판 더",
    year: 2024,
    genres: ["스포츠", "드라마"],
    description: "은퇴 경기에서 진 탁구 선수가 동네 탁구장에서 초등학생에게 또 진다. 그리고 다시 라켓을 잡는다.",
    poster: ["#be123c", "#4c0519"],
    similarIds: ["1", "3"],
  },
  {
    id: "8",
    title: "우주 택배 1호",
    year: 2026,
    genres: ["SF", "코미디"],
    description: "배송 기사 경력 3년 차, 이번 배송지는 화성이다. 문제는 받는 사람이 집에 없다는 것.",
    poster: ["#0891b2", "#312e81"],
    similarIds: ["4", "3"],
  },
];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function isBroken(key: BreakKey) {
  const store = await cookies();
  return store.get(cookieName(key))?.value === "1";
}

/** 작품 목록 (300ms) */
export async function getMovies(): Promise<Movie[]> {
  await wait(300);
  return movies;
}

/**
 * 작품 하나 (300ms)
 * 없는 작품이면 에러를 던지지 않고 null을 돌려줘요.
 * → "없음"은 예상한 상황이니까 값으로 알리고, 404를 띄울지는 페이지가 정해요.
 */
export async function getMovie(id: string): Promise<Movie | null> {
  await wait(300);
  return movies.find((m) => m.id === id) ?? null;
}

/**
 * 비슷한 작품 (800ms)
 * 고장 스위치가 켜지면 에러를 던져요. → 예상 못 한 에러
 */
export async function getSimilar(id: string): Promise<Movie[]> {
  await wait(800);
  if (await isBroken("similar")) {
    throw new Error("추천 서버가 응답하지 않아요 (503)");
  }
  const movie = movies.find((m) => m.id === id);
  if (!movie) return [];
  return movie.similarIds
    .map((similarId) => movies.find((m) => m.id === similarId))
    .filter((m): m is Movie => m !== undefined);
}

/** 발표 데모용: 레이아웃이 쓰는 데이터. 스위치가 켜지면 에러를 던져요. */
export async function getDemoLayoutData() {
  await wait(200);
  if (await isBroken("layout")) {
    throw new Error("레이아웃 데이터 서버가 응답하지 않아요 (503)");
  }
  return { ok: true };
}

/** 발표 데모용: (main) 레이아웃(헤더)이 쓰는 데이터. 스위치가 켜지면 에러를 던져요. */
export async function getMainLayoutData() {
  await wait(100);
  if (await isBroken("main-layout")) {
    throw new Error("헤더 데이터 서버가 응답하지 않아요 (503)");
  }
  return { ok: true };
}
