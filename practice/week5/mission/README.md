# 5주차 Caching 실습

## 실행 방법

```bash
git switch week5/hyobee/caching
cd practice/week5/mission
pnpm install
pnpm dev
```

브라우저에서 `http://localhost:3000`을 열고 `app/data.ts`, `app/actions.ts`의 TODO 세 곳을 완성하세요.

1. `readMovie`를 React `cache`로 감싸 두 카드의 읽기 번호를 같게 만듭니다.
2. `getMovieCached`에 `'use cache'`, `cacheLife`, `cacheTag`를 적용하고 새로고침 후에도 번호가 유지되는지 확인합니다.
3. 좋아요 수정 후 `updateTag`를 호출해 변경된 값이 바로 표시되게 합니다.

화면 아래의 추가 실습에서는 Prefetch 방식에 따라 영화 상세 페이지의 로딩이 어떻게 달라지는지 비교할 수 있습니다.

정답 코드는 `practice/week5/sample`에서 확인할 수 있습니다.
