# 넥플릭스 4주차 Data Fetching Lab

[발표·실습 페이지 열기](https://nexflix-data-fetching-lab.vercel.app)

배포 링크에서 개념 설명과 블록 실습을 따라갈 수 있습니다. 사전 과제 코드는 아래 mission 폴더에서 작성합니다.

```sh
pnpm install
pnpm dev
```

터미널에 표시된 주소에서 발표를 시작합니다. 개념 설명 19페이지(+ Mutations 2페이지) 사이에서 주제별 블록 실습 6개(+ Mutations 3개)를 진행하고, 마지막에 `/mission`에서 사전 과제 코드를 함께 설명합니다. 오른쪽 목차에서 원하는 항목으로 이동할 수 있습니다.

사전 과제는 [별도 mission 폴더](../mission/README.md)에서 실행합니다.

| 주제 | 사전 과제 | 발표 실습 |
| --- | --- | --- |
| Request Waterfalls | 세 요청을 Promise.all로 동시에 출발시키기 | Promise.all로 병렬화, 의존하는 요청을 Suspense 안의 자식으로 옮기기 |
| Preloading Data | preload로 출연진 요청 앞당기기 | preload 먼저 호출하기, React.cache로 같은 요청 합치기 |
| Client Fetching | Route Handler `GET /api/reviews` 만들기 | useEffect와 useSWR의 요청 횟수 비교, 브라우저 워터폴을 서버 + use()로 옮기기 |
| Data Mutations (짧게) | - | onSubmit vs form action(JavaScript 끄기), useActionState로 에러 돌려받기, useFormStatus 호출 위치 |

미리보기는 실행할 때마다 Next.js 페이지를 새로 요청하고, 데이터 함수(`app/data.ts`)에 넣은 지연 시간으로 실제 요청 흐름을 재현합니다. 막대는 각 요청이 출발하고 끝난 시점을 페이지 요청 기준으로 보여줍니다. 보라색은 서버에서, 주황색은 브라우저에서 출발한 요청입니다.

과제 편집기는 입력의 TSX 문법을 확인하고 기본 코드·예제 코드와 같은 형태인지 비교합니다. 편집기에 붙여 넣은 임의 코드를 서버에서 실행하지는 않습니다. 이름은 스터디 저장소 README의 명단을 사용했습니다.
