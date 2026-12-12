import { CacheLab } from './components';
import { NavigationDemo } from './navigation-demo';

export default function Page() {
  return (
    <main>
      <section className="hero">
        <h1>캐시는 어디까지 기억할까?</h1>
        <p className="lead">TODO 3개를 채우고 요청 번호가 어떻게 달라지는지 확인하세요.</p>
      </section>
      <CacheLab />
      <NavigationDemo />
    </main>
  );
}
