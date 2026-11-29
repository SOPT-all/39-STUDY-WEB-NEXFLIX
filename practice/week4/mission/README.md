# 넥플릭스 4주차 사전 과제

발표·실습 페이지: https://nexflix-data-fetching-lab.vercel.app (과제 해설은 [/mission](https://nexflix-data-fetching-lab.vercel.app/mission))

저장소를 클론하고 발표 브랜치로 이동합니다.

```sh
git clone https://github.com/SOPT-all/39-STUDY-WEB-NEXFLIX.git
cd 39-STUDY-WEB-NEXFLIX
git switch week4/gihun/data-fetching
```

이어서 사전 과제를 실행합니다.

```sh
cd practice/week4/mission
pnpm install
pnpm dev
```

브라우저에서 기본 화면을 확인하고 TODO 세 곳을 채워 오세요. 각 섹션의 막대는 요청이 출발하고 끝난 시점이고, 새로고침할 때마다 다시 잽니다.

1. `app/movie-detail.tsx`에서 차례로 기다리는 세 요청을 동시에 출발시킵니다. 영화 정보·리뷰·비슷한 작품 막대가 모두 0초에서 출발하고, 섹션이 약 3.3초가 아니라 약 1.5초에 도착하면 성공입니다.
2. `app/watch-section.tsx`에서 시청 가능 여부를 확인하기 전에 `preload`를 호출합니다. 출연진 막대가 1초가 아니라 0초에서 출발하고, 약 1.5초에 도착하면 성공입니다.
3. `app/api/reviews/route.ts`의 `GET`이 `readReviews()`의 결과를 JSON으로 응답하게 합니다. 지금은 500 에러가 표시되고, 완성하면 스터디원 리뷰 목록이 보입니다.

발표에서는 작성한 코드를 과제 해설 편집기에 넣고 화면 결과를 함께 비교합니다.
