"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { breakSwitches, cookieName, type BreakKey } from "@/lib/break";

function writeSwitchCookie(key: BreakKey, on: boolean) {
  document.cookie = `${cookieName(key)}=${on ? "1" : ""}; path=/; max-age=${on ? 60 * 60 * 24 : 0}`;
}

// 🔧 고장 스위치: 서버를 일부러 고장 내고 고쳐요.
// - 켜면: 바로 다시 그려서 에러가 어떻게 보이는지 확인
// - 끄면: 일부러 다시 그리지 않아요 → 화면의 "다시 시도"(retry)로 복구해 보세요!
export default function BreakPanel({ initial }: { initial: Record<BreakKey, boolean> }) {
  const router = useRouter();
  const [state, setState] = useState(initial);
  const [hint, setHint] = useState("");

  function toggle(key: BreakKey, on: boolean) {
    writeSwitchCookie(key, on);
    setState((prev) => ({ ...prev, [key]: on }));

    if (on) {
      setHint("고장 났어요! 어느 라벨이 바뀌었나요?");
      router.refresh();
    } else {
      setHint("고쳤어요. 새로고침 말고 화면의 ‘다시 시도’를 눌러보세요.");
    }
  }

  return (
    <aside className="break-panel">
      <strong>🔧 고장 스위치</strong>
      {breakSwitches.map((s) => (
        <label key={s.key} className={state[s.key] ? "on" : ""}>
          <input type="checkbox" checked={state[s.key]} onChange={(e) => toggle(s.key, e.target.checked)} />
          {s.label}
        </label>
      ))}
      {hint && <p className="hint">{hint}</p>}
    </aside>
  );
}
