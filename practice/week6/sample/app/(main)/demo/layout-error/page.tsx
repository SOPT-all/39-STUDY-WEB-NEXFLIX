import Frame from "@/app/_components/frame";

// 발표 데모: 🔧 "데모 레이아웃 고장"을 켜고, 라벨이 어떤 파일로 바뀌는지 보세요.
export default function DemoPage() {
  return (
    <Frame file="app/(main)/demo/layout-error/page.tsx" kind="page">
      <p>
        이 폴더에는 <code>error.tsx</code>가 있어요. 그런데 레이아웃을 고장 내면 누가 잡을까요?
      </p>
    </Frame>
  );
}
