"use client"; // 에러 경계는 반드시 클라이언트 컴포넌트

import { useEffect } from "react";
import Frame from "../_components/frame";

// 페이지 단위 에러 경계: (main) 안의 페이지에서 난 에러가 여기까지 올라오면
// 페이지 전체가 이 화면으로 바뀌어요. (헤더는 layout이라 그대로)
export default function MainError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error); // 실제 서비스라면 에러 수집 도구로 보내요
  }, [error]);

  const message = error instanceof Error ? error.message : String(error);
  // 배포 모드에서는 서버 에러 메시지가 가려지고 digest(식별자)만 와요
  const digest = error instanceof Error && "digest" in error ? String(error.digest) : null;

  return (
    <Frame file="app/(main)/error.tsx" kind="error">
      <h1>페이지를 보여줄 수 없어요</h1>
      <p className="muted">{message}</p>
      {digest && <p className="muted">digest: {digest}</p>}
      <button type="button" className="btn" onClick={() => retry()}>
        다시 시도
      </button>
    </Frame>
  );
}
