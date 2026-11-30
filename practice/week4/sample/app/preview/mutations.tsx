"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import type { ReviewState } from "../actions";

// Server Action은 preview/page.tsx(서버)에서 bind해서 props로 받음.
// 클라이언트에서 bind하고 JS 없이 제출하면 서버가 멈추는 문제가 있었음 (Next 16.4.5)
type FormAction = (formData: FormData) => Promise<void>;
type StateAction = (
  prev: ReviewState,
  formData: FormData,
) => Promise<ReviewState>;

// form 실습 - 기본 상태 (onSubmit + useState)

export function ClientReviewForm() {
  const [reviews, setReviews] = useState<string[]>([]);

  return (
    <>
      <form
        className="review-form"
        onSubmit={(event) => {
          event.preventDefault(); // JS가 꺼져 있으면 여기까지 안 옴
          const formData = new FormData(event.currentTarget);
          const review = String(formData.get("review") ?? "").trim();
          if (review) setReviews((prev) => [...prev, review]);
          event.currentTarget.reset();
        }}
      >
        <input name="review" placeholder="한 줄 리뷰" autoComplete="off" />
        <button className="run">등록</button>
      </form>
      <section className="saved-reviews">
        <h3>화면에만 있는 리뷰 {reviews.length}개</h3>
        {reviews.length ? (
          <ul className="names">
            {reviews.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        ) : (
          <p className="loading">아직 없습니다.</p>
        )}
      </section>
    </>
  );
}

// useActionState 실습 - 블록 추가

const initial: ReviewState = { error: null, value: "" };

export function StatefulReviewForm({ action }: { action: StateAction }) {
  // [state, form에 넘길 action, 실행 중 여부]
  const [state, formAction, isPending] = useActionState(action, initial);

  return (
    <form action={formAction} className="review-form">
      {/* 제출하면 input이 비워지니까, 실패했을 땐 입력했던 값을 다시 넣어 줌 */}
      <input
        key={state.value + String(state.error)}
        name="review"
        defaultValue={state.value}
        placeholder="한 줄 리뷰"
        autoComplete="off"
      />
      <button className="run" disabled={isPending}>
        {isPending ? "확인 중…" : "등록"}
      </button>
      {state.error && (
        <p className="form-error" role="alert">
          {state.error}
        </p>
      )}
    </form>
  );
}

// useFormStatus 실습

// 기본 상태: form을 그리는 컴포넌트에서 호출. 여기는 form 바깥이라 pending이 늘 false
export function SameComponentReviewForm({ action }: { action: FormAction }) {
  const { pending } = useFormStatus();
  return (
    <form action={action} className="review-form">
      <input name="review" placeholder="한 줄 리뷰" autoComplete="off" />
      <button className="run" disabled={pending}>
        {pending ? "등록 중…" : "등록"}
      </button>
    </form>
  );
}

// 블록 추가: form 안쪽 자식에서 호출
function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button className="run" disabled={pending}>
      {pending ? "등록 중…" : "등록"}
    </button>
  );
}

export function SplitReviewForm({ action }: { action: FormAction }) {
  return (
    <form action={action} className="review-form">
      <input name="review" placeholder="한 줄 리뷰" autoComplete="off" />
      <SubmitButton />
    </form>
  );
}
