"use server";

import { revalidatePath } from "next/cache";
import { clearSavedReviews, saveReview } from "./review-store";

// 'use server' 파일에서 export한 async 함수 = 브라우저에서 부를 수 있는 서버 함수
// key는 서버 컴포넌트에서 bind로 미리 넣어 둠: addReview.bind(null, 'form-1')
// 그래서 form에서는 (formData)만 받는 함수가 됨

const MIN = 5;
const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));
const read = (formData: FormData) =>
  String(formData.get("review") ?? "").trim();

function refresh() {
  revalidatePath("/preview"); // 저장 후 미리보기 다시 렌더링
}

// form 실습: FormData에서 꺼내서 저장
export async function addReview(key: string, formData: FormData) {
  const review = read(formData);
  if (!review) return;
  await saveReview(key, review);
  refresh();
}

// useActionState 실습 - 기본 상태: 검증에 걸려도 아무것도 안 돌려줌
export async function addReviewSilently(key: string, formData: FormData) {
  const review = read(formData);
  if (review.length < MIN) return; // 그냥 끝남. 사용자는 왜 안 됐는지 모름
  await saveReview(key, review);
  refresh();
}

export type ReviewState = { error: string | null; value: string };

// useActionState 실습 - 블록 추가: 첫 인자로 이전 state를 받고, return한 값이 다음 state
export async function addReviewWithState(
  key: string,
  _prev: ReviewState,
  formData: FormData,
): Promise<ReviewState> {
  await wait(500);
  const review = read(formData);
  if (review.length < MIN)
    return {
      error: `${MIN}자 이상 써 주세요. (지금 ${review.length}자)`,
      value: review,
    };
  await saveReview(key, review);
  refresh();
  return { error: null, value: "" };
}

// useFormStatus 실습: pending이 보이게 일부러 1.5초 기다림
export async function addReviewSlowly(key: string, formData: FormData) {
  await wait(1500);
  await addReview(key, formData);
}

export async function clearReviews(key: string) {
  await clearSavedReviews(key);
  refresh();
}
