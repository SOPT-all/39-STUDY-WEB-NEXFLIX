# 🚨 Week6 실습: Error Handling (mission)

저장소를 클론하고 발표 브랜치로 이동합니다.

```sh
git clone https://github.com/SOPT-all/39-STUDY-WEB-NEXFLIX.git
cd 39-STUDY-WEB-NEXFLIX
git switch week6/juhyung/error-handling
```

이어서 사전 과제를 실행합니다.

```sh
cd practice/week6/mission
pnpm install
pnpm dev
```

넷플릭스 화면과 가짜 DB(`lib/db.ts`)는 준비돼 있어요. 코드의 `TODO(미션 N)` 세 곳을 채워 주세요.
막히면 `../sample` 에서 같은 경로의 파일을 열어보세요.

> 🔧 **고장 스위치**: 화면 오른쪽 아래 스위치로 "비슷한 작품" 서버를 일부러 고장 낼 수 있어요.
> 켜면 바로 화면이 다시 그려지고, 끌 때는 일부러 다시 그리지 않아요. 화면의 **다시 시도**로 복구해 보세요.
>
> 🏷️ 화면의 점선 라벨은 **지금 그 부분을 그린 파일**이에요. (빨강 = error, 주황 = not-found, 보라 점선 상자 = 컴포넌트 경계)
> 에러가 났을 때 라벨이 어떤 파일로 바뀌는지 보면 누가 에러를 잡았는지 알 수 있어요.

## 미션

| 미션 | 주제 | 파일 | 확인 |
| --- | --- | --- | --- |
| 1 | 📂 404 화면이 뜨는 두 경로 | `app/not-found.tsx` 만들기<br>`app/(main)/title/[id]/page.tsx`에서 `notFound()` 호출<br>`app/(main)/title/[id]/not-found.tsx` 만들기 | `/asdf` → 헤더 없는 전체 404<br>`/title/999` → 헤더는 그대로, 본문만 "작품 없음" |
| 2 | 🐛 try/catch가 404를 삼키는 버그 | `app/(watch)/watch/[id]/page.tsx` | `/watch/999` → "재생 중 문제가 생겼어요"가 아니라 404 화면 |
| 3 | 🧱 컴포넌트 단위 경계와 `retry` | `app/_components/section-boundary.tsx` | 3-1: `catchError`로 경계 만들기<br>3-2: "다시 시도" 버튼에 `retry` 연결<br>→ 고장을 켜면 **보라 점선 상자 안만** 에러, 위의 작품 정보는 그대로<br>→ 끄고 다시 시도하면 새로고침 없이 그 줄만 복구 |

헤더 아래 **🧪 에러 확인** 줄의 바로가기(없는 작품 / 없는 작품 재생 / 없는 주소)로 바로 확인할 수 있어요.
