import Link from "next/link";

const agenda = [
  {
    title: "개념 · 예제 · 블록 실습",
    description:
      "워터폴 · Promise.all · preload · Route Handler · SWR · use() · 잠깐 Mutations",
    href: "/concepts/fetching",
  },
  {
    title: "과제 해설",
    description: "미리 풀어 온 코드를 입력하고 실행하기",
    href: "/mission",
  },
];

export default function Page() {
  return (
    <main className="lab cover">
      <header className="cover-hero">
        <p className="series">넥플릭스 4주차 · Data Fetching</p>
        <h1>
          데이터는 언제, 어디서
          <br />
          가져와야 할까?
        </h1>
        <p className="intro-description">
          영화 상세 페이지 하나에 필요한 데이터를 언제, 어디서 출발시키는지에
          따라 화면이 3.3초에서 1.5초로 빨라지는 과정을 직접 실행하며
          살펴봅니다. 샤라웃투심사장..
        </p>
        <Link href="/concepts/fetching" className="run start-link">
          발표 시작 <span aria-hidden="true">→</span>
        </Link>
      </header>
      <nav className="cover-agenda" aria-label="발표 순서">
        <h2>진행 순서</h2>
        <ol>
          {agenda.map(({ title, description, href }, index) => (
            <li key={href}>
              <Link href={href}>
                <span className="agenda-number" aria-hidden="true">
                  0{index + 1}
                </span>
                <span>
                  <strong>{title}</strong>
                  <small>{description}</small>
                </span>
                <span className="agenda-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </main>
  );
}
