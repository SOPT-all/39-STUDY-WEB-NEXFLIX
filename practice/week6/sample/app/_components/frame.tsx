// 🏷️ 이 부분을 그린 파일 이름을 라벨로 보여줘요.
// 에러가 나면 라벨이 어떤 파일로 바뀌는지 보세요! (빨강 = error, 주황 = not-found, 보라 = 컴포넌트 경계)
type Kind = "layout" | "page" | "loading" | "error" | "not-found" | "boundary";

export default function Frame({
  file,
  kind,
  children,
}: {
  file: string;
  kind: Kind;
  children: React.ReactNode;
}) {
  return (
    <div className={`frame frame-${kind}`}>
      <span className="file-label">{file}</span>
      {children}
    </div>
  );
}
