import { getDemoLayoutData } from "@/lib/db";
import Frame from "@/app/_components/frame";

// 🔧 "데모 레이아웃 고장"을 켜면 여기서 에러가 나요.
// 같은 폴더의 error.tsx는 이 layout을 감싸지 않아서 못 잡아요 → 위쪽 (main)/error.tsx가 잡음
export default async function DemoLayout({ children }: { children: React.ReactNode }) {
  await getDemoLayoutData();

  return (
    <Frame file="app/(main)/demo/layout-error/layout.tsx" kind="layout">
      {children}
    </Frame>
  );
}
