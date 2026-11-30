<<<<<<< HEAD
// TODO(미션 1): 아래 import와 <LikeButton />의 주석을 풀고 에러를 확인한 뒤, like-button.tsx를 고쳐보세요.
// import LikeButton from './like-button';
// TODO(미션 3): 아래 import 2개와 <RateButton />의 주석을 풀고 에러를 확인한 뒤, 함수 없이 movie만 넘기도록 고쳐보세요.
// import { movies } from '@/lib/movies';
// import RateButton from './rate-button';
import TogglePanel from './toggle-panel';

export default function Home() {
  console.log('[Page] 렌더링');

  return (
    <main>
      <h1>NEXFLIX 3주차 렌더링 실습</h1>

      <section>
        <h2>미션 1. {"'use client'"} 붙이기</h2>
        {/* <LikeButton /> */}
      </section>

      <section>
        <h2>미션 2. import 대신 children으로 넘기기</h2>
        {/* TODO(미션 2): MovieList를 import해서 TogglePanel의 children으로 넘겨보세요. */}
        <TogglePanel />
      </section>

      <section>
        <h2>미션 3. 직렬화 가능한 props만 넘기기</h2>
        {/* <RateButton movie={movies[1]} onRate={() => console.log(`${movies[1].title} 평가`)} /> */}
      </section>
=======
import { connection } from 'next/server';
import { members } from './members';
import { ClientPanel } from './client-panel';
import MissionCounter from './counter';

function MemberList() {
  return <ul>{members.map((name) => <li key={name}>{name}</li>)}</ul>;
}

async function SlowMemberList() {
  await new Promise<void>((resolve) => setTimeout(resolve, 2500));
  return <MemberList />;
}

export default async function Page() {
  await connection();

  return (
    <main className="lab">
      <header className="lab-heading">
        <h1>코드 채우기</h1>
      </header>
      <div className="concepts">
        <section className="panel">
          <h2>Streaming &amp; Suspense</h2>
          <p>로딩 문구를 먼저 보여주고 이름 목록은 준비되면 표시하세요.</p>
          {/* TODO 1. SlowMemberList에 Suspense 경계와 fallback을 추가하세요. */}
          <SlowMemberList />
        </section>
        <section className="panel">
          <h2>Composition Patterns</h2>
          <p>열기 버튼을 누르면 스터디원 이름이 표시되도록 조합하세요.</p>
          {/* TODO 2. MemberList를 ClientPanel의 children으로 넘기세요. */}
          <ClientPanel />
        </section>
        <section className="panel">
          <h2>Hydration</h2>
          <p>서버에서 전달한 인원수로 시작하고, +1을 누르면 숫자가 올라가게 하세요.</p>
          <MissionCounter initialCount={members.length} />
        </section>
      </div>
>>>>>>> 5b4d0fa646a033191ea6eeb23a495ae5fc3c83ff
    </main>
  );
}
