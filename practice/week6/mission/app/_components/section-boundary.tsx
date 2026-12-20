"use client";

import { type ErrorInfo } from "next/error";
import Frame from "./frame";

// 에러가 났을 때 보여줄 화면이에요.
// catchError에 넘기면 두 번째 인자로 { error, retry }를 받아요.
export function SectionError({ title }: { title: string }, { error }: ErrorInfo) {
  const message = error instanceof Error ? error.message : String(error);

  return (
    <div className="error-box">
      <span>
        <strong>{title}</strong>을 불러오지 못했어요: {message}
      </span>
      {/* TODO(미션 3-2): ErrorInfo에서 retry를 꺼내 "다시 시도" 버튼에 연결해 주세요. */}
      <button type="button" className="btn">
        다시 시도
      </button>
    </div>
  );
}

// TODO(미션 3-1): next/error 의 catchError로 SectionError를 에러 경계로 만들고,
// 아래 children을 그 경계로 감싸 주세요. (title도 넘겨야 해요!)
//
// 지금은 children을 그대로 보여주기만 해서 에러를 못 잡아요.
// 그래서 에러가 위로 올라가 (main)/error.tsx가 페이지 전체를 갈아끼워요.
export default function SectionBoundary({ children }: { title: string; children: React.ReactNode }) {
  return (
    <Frame file="app/_components/section-boundary.tsx" kind="boundary">
      {children}
    </Frame>
  );
}
