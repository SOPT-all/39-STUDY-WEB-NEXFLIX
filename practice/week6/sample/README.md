# ✅ Week6 실습: Error Handling (sample)

`mission` 의 완성본이에요. `pnpm install` → `pnpm dev`

화면의 점선 라벨은 그 부분을 그린 파일이에요. (빨강 error, 주황 not-found, 보라 점선 상자 컴포넌트 경계)
오른쪽 아래 🔧 고장 스위치를 켜고, **라벨이 어떤 파일로 바뀌는지** 보세요.

## 에러는 두 종류

| 구분 | 이 실습에서 | 처리 방법 |
| --- | --- | --- |
| 예상한 에러 | 없는 작품, 없는 주소 | 에러를 던지지 않고 **값으로 알림** → `getMovie`가 `null` 반환, 페이지가 `notFound()` |
| 예상 못 한 에러 | 추천 서버 고장 | 에러를 **던지고 경계에서 잡음** → `catchError`, `error.tsx` |

## 미션 정답

| 미션 | 파일 | 핵심 |
| --- | --- | --- |
| 1 | `app/not-found.tsx`<br>`app/(main)/title/[id]/page.tsx`, `not-found.tsx` | 주소가 안 맞으면 루트 `not-found`, `notFound()`는 **가장 가까운** `not-found` |
| 2 | `app/(watch)/watch/[id]/page.tsx` | `notFound()`는 특별한 에러를 던져서 동작 → catch 맨 위에서 `unstable_rethrow(e)` |
| 3 | `app/_components/section-boundary.tsx` | `catchError`로 감싼 부분만 에러 화면. `retry()`는 서버에서 다시 받아와 다시 그림 |

## 🎤 발표 데모: 같은 폴더 layout의 에러

헤더 아래 바로가기의 **레이아웃 데모**(`/demo/layout-error`) → 🔧 **데모 레이아웃 고장** 켜기

- 같은 폴더에 `error.tsx`가 있는데도, 라벨을 보면 위쪽 `app/(main)/error.tsx`가 잡아요.
- `error.tsx`는 같은 폴더의 `page`는 감싸지만 `layout`은 감싸지 않기 때문이에요.
- 그래서 루트 레이아웃의 에러는 `global-error.tsx`가 처리해요.

한 단계 더: 아무 화면에서 **헤더 레이아웃 고장** 켜기

- 이번엔 `app/(main)/layout.tsx`(헤더)가 고장 나요. 같은 폴더의 `(main)/error.tsx`는 못 잡고, 한 단계 위 `app/error.tsx`가 잡아요.
- 헤더까지 통째로 사라지지만 고장 스위치는 남아요. 루트 `layout.tsx`는 `app/error.tsx` 바깥이라 그대로이기 때문이에요.
- 스위치를 끄고 **다시 시도**를 누르면 헤더가 돌아와요.

| 고장 난 곳 | 잡는 파일 | 남는 것 |
| --- | --- | --- |
| 비슷한 작품 줄 | `section-boundary.tsx` (catchError) | 헤더, 작품 정보 |
| `demo/layout-error/layout.tsx` | `(main)/error.tsx` | 헤더 |
| `(main)/layout.tsx` | `app/error.tsx` | 루트 레이아웃(고장 스위치)만 |
| 루트 `layout.tsx` | `global-error.tsx` (이 실습엔 없음) | 없음 (html, body부터 새로 그림) |

## 🔨 깨뜨려보기 (확인 후 꼭 되돌리기!)

| 해보기 | 결과 |
| --- | --- |
| `watch/[id]/page.tsx`에서 `unstable_rethrow(e)` 지우기 | `/watch/999`가 404 대신 "재생 중 문제가 생겼어요" |
| `section-boundary.tsx`의 `'use client'` 지우기 | 에러. 에러 경계는 클라이언트 컴포넌트여야 함 |
| 고장을 켠 채로 **다시 시도** | 다시 실패해서 에러 화면 그대로 (`retry`는 진짜로 다시 요청함) |
| `(main)/error.tsx`의 `retry()`를 `reset()`으로 바꾸고, 고장 끈 뒤 누르기 | 에러 상태만 지우고 데이터를 다시 받지 않아서, 고장을 꺼도 복구 안 됨 |
| `pnpm build && pnpm start` 후 레이아웃 데모 고장 켜기 | 원래 메시지 대신 `Minified React error #441`(서버 에러 메시지는 숨긴다는 뜻)과 `digest` 번호만 보임 (서버 정보 유출 방지) |

