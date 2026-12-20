import { getMainLayoutData } from "@/lib/db";
import Header from "../_components/header";

// (main) 안의 페이지는 헤더를 공유해요.
// 페이지에서 에러가 나도 이 레이아웃(헤더)은 남아요.
//
// 🔧 "헤더 레이아웃 고장"을 켜면 이 레이아웃 자체에서 에러가 나요.
// 같은 폴더의 (main)/error.tsx는 이 layout을 감싸지 않아서 못 잡아요 → 한 단계 위 app/error.tsx가 잡음
export default async function MainLayout({ children }: { children: React.ReactNode }) {
  await getMainLayoutData();

  return (
    <>
      <Header />
      {children}
    </>
  );
}
