import Frame from "@/app/_components/frame";

export default function TitleLoading() {
  return (
    <Frame file="app/(main)/title/[id]/loading.tsx" kind="loading">
      <p className="muted">불러오는 중...</p>
    </Frame>
  );
}
