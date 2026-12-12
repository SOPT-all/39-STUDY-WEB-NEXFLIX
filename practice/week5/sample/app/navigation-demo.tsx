'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function NavigationDemo() {
  const router = useRouter();
  const [prefetched, setPrefetched] = useState(false);

  return (
    <section className="navigation-demo">
      <div className="navigation-header">
        <p className="optional">추가 실습</p>
        <h2>페이지는 언제 미리 받을까?</h2>
        <p>F12 → Network를 열고, 클릭 전에 요청이 생기는 시점을 비교해 보세요.</p>
      </div>
      <div className="prefetch-grid">
        <article className="prefetch-option">
          <span className="option-number">1</span>
          <h3>바로 미리 받기</h3>
          <p className="when">링크가 보일 때 요청</p>
          <p>클릭하기 전에 Network에 요청이 생기는지 확인합니다.</p>
          <Link href="/movies/parasite" prefetch={true}>기생충 페이지 열기</Link>
        </article>

        <article className="prefetch-option">
          <span className="option-number">2</span>
          <h3>클릭할 때 받기</h3>
          <p className="when">클릭한 뒤 요청</p>
          <p>클릭하기 전에는 요청이 없는지 확인합니다.</p>
          <Link href="/movies/inception" prefetch={false}>인셉션 페이지 열기</Link>
        </article>

        <article className="prefetch-option">
          <span className="option-number">3</span>
          <h3>마우스를 올리면 받기</h3>
          <p className="when">마우스를 올리는 순간 요청</p>
          <p>클릭하지 말고 링크에 마우스만 올려보세요.</p>
          <Link
            href="/movies/interstellar"
            prefetch={false}
            onMouseEnter={() => {
              router.prefetch('/movies/interstellar');
              setPrefetched(true);
            }}
          >
            인터스텔라 페이지 열기
          </Link>
          <span className={`prefetch-status ${prefetched ? 'done' : ''}`}>
            {prefetched ? '✓ 미리 받기 실행됨' : '아직 실행되지 않음'}
          </span>
        </article>
      </div>
      <p className="production-note">※ 실제 prefetch 요청 비교는 pnpm build → pnpm start에서 가장 정확합니다.</p>
    </section>
  );
}
