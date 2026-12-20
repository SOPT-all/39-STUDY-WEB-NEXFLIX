"use client";

import { catchError, type ErrorInfo } from "next/error";
import Frame from "./frame";

// [미션 3] 컴포넌트 단위 에러 경계
// error.tsx는 페이지 구간(세그먼트) 전체를 갈아끼우지만,
// catchError로 만든 경계는 감싼 부분만 에러 화면으로 바꿔요.
function SectionError({ title }: { title: string }, { error, retry }: ErrorInfo) {
  const message = error instanceof Error ? error.message : String(error);

  return (
    <div className="error-box">
      <span>
        <strong>{title}</strong>을 불러오지 못했어요: {message}
      </span>
      {/* retry: 서버에서 다시 받아와 이 부분만 다시 그려요 (바깥 상태는 그대로) */}
      <button type="button" className="btn" onClick={() => retry()}>
        다시 시도
      </button>
    </div>
  );
}

const Boundary = catchError(SectionError);

export default function SectionBoundary({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Frame file="app/_components/section-boundary.tsx" kind="boundary">
      <Boundary title={title}>{children}</Boundary>
    </Frame>
  );
}
