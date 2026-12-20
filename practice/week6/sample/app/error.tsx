"use client";

import Frame from "./_components/frame";

// 루트 바로 아래의 에러 경계: (main)/layout.tsx처럼 레이아웃에서 난 에러가 여기까지 올라와요.
// 헤더까지 통째로 바뀌지만, 루트 layout.tsx에 있는 고장 스위치는 남아요.
// (루트 layout.tsx 자체의 에러는 여기서도 못 잡고 global-error.tsx가 필요해요)
export default function RootError({ error, retry }: { error: unknown; retry: () => void }) {
  const message = error instanceof Error ? error.message : String(error);

  return (
    <Frame file="app/error.tsx" kind="error">
      <h1>화면 전체를 불러오지 못했어요</h1>
      <p className="muted">{message}</p>
      <button type="button" className="btn" onClick={() => retry()}>
        다시 시도
      </button>
    </Frame>
  );
}
