import { CacheLab } from './components';
import { NavigationDemo } from './navigation-demo';

export default function Page() {
  return (
    <main>
      <section className="hero">
        <h1>캐시는 어디까지 기억할까?</h1>
        <p className="lead">아래 세 결과의 요청 번호를 비교하고 새로고침해 보세요.</p>
      </section>
      <CacheLab />
      <NavigationDemo />
    </main>
  );
}
