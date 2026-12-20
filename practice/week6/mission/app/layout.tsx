import { cookies } from "next/headers";
import { breakSwitches, cookieName, type BreakKey } from "@/lib/break";
import BreakPanel from "./_components/break-panel";
import "./globals.css";

// 루트 레이아웃: 모든 화면 오른쪽 아래에 🔧 고장 스위치를 띄워요.
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const store = await cookies();
  const initial = Object.fromEntries(
    breakSwitches.map((s) => [s.key, store.get(cookieName(s.key))?.value === "1"]),
  ) as Record<BreakKey, boolean>;

  return (
    <html lang="ko">
      <body>
        {children}
        <BreakPanel initial={initial} />
      </body>
    </html>
  );
}
