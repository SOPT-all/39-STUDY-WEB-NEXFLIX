"use client";

import Frame from "@/app/_components/frame";

// 같은 폴더의 에러 경계: page에서 난 에러만 잡아요. (layout 에러는 못 잡음)
export default function DemoError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <Frame file="app/(main)/demo/layout-error/error.tsx" kind="error">
      <p>같은 폴더의 error.tsx가 잡았어요.</p>
      <button type="button" className="btn" onClick={() => retry()}>
        다시 시도
      </button>
    </Frame>
  );
}
