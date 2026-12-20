import Header from "../_components/header";

// (main) 안의 페이지는 헤더를 공유해요.
// 페이지에서 에러가 나도 이 레이아웃(헤더)은 남아요.
export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}
