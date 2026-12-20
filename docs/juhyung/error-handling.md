# not-found.tsx & notFound()

`notFound()`는 "파일을 찾을 수 없음"이라는 예외를 던지는(throw) 함수이다.

`not-found.tsx`는 그 예외를 받아서(catch) 화면을 그려 주는 파일이다. (2주차에 배웠던 특수파일이다!!)

## 이게 왜 필요할까?

`/user/42` 같은 동적 라우트를 생각해 보자.

URL 형식은 맞으니 라우팅은 성공한다. 그런데 DB에 42번 유저가 없을 경우, 404 에러로 처리해야 한다.

이처럼 URL은 맞는데 데이터가 없을 경우에는, 코드에서 `notFound()`를 직접 호출한다.

그리고 `/amlcnls` 같은 아예 없는 URL일 경우에는 루트의 `not-found.tsx`가 자동으로 처리한다.

그 외에 이벤트 핸들러나 useEffect와 같이 client component 안에서 발생한 에러는 try-catch로 잡는다.

## 그냥 try-catch로 다 실행하면 되는 거 아닌가? 왜 이런 함수와 파일 방식으로 실행할까?

이런 방식으로 실행하는 이유는 여러 가지 이유가 있다.

여러 이유가 있지만 가장 큰 이유는, React에서는 **렌더링 중에 발생한 에러를 try/catch로 잡을 수 없기** 때문이다. 그래서 React는 렌더링 중 에러는 **Error Boundary**로 잡고, 이벤트 핸들러나 비동기 코드처럼 렌더링 밖에서 발생한 에러는 **try/catch**로 직접 처리한다. 이건 Next.js에서도 마찬가지다.

Next.js는 이 Error Boundary로 감싸는 작업을 **폴더 구조로 자동화**했다. `error.tsx`, `not-found.tsx`를 원하는 폴더에 두기만 하면 그 위치가 곧 에러를 잡는 경계가 된다.

폴더 구조로 자동화한 형태는 라우트를 만드는 Next.js의 **"설정보다 관례" 철학**이 에러 처리에도 스며들었다고 볼 수 있다.

## notFound() 함수

```tsx
// app/user/[id]/page.tsx
import { notFound } from 'next/navigation'

export default async function UserPage({ params }) {
  const { id } = await params
  const user = await getUser(id)   // 없으면 undefined

  if (!user) {
    notFound()                     // 여기서 실행이 끊김
  }

  return <h1>{user.name}</h1>      // user가 확실히 존재
}
```

## notFound() 함수의 특징

### 1. 예외를 던지는 방식이다

`notFound()`를 호출하면 내부적으로 특수한 에러가 throw되고, 그 라우트 세그먼트의 렌더링이 중단된다. 그래서 `return notFound()`라고 쓸 필요가 없고 호출만 해도 아래 코드는 실행되지 않는다.

### 2. TypeScript가 이걸 감지한다

처음 `user`의 타입은 `User | undefined`이다. `notFound()`의 반환 타입이 `never`(값이 하나도 없는 타입)이므로, TypeScript는 이 함수가 호출한 지점으로 절대 돌아오지 않는다고 판단한다. 따라서 `if (!user) notFound()` 아래에서는 `user`가 undefined를 제외한 `User` 타입으로 좁혀지고, `user.name`을 바로 쓸 수 있다. 만약 반환 타입이 `void`였다면 함수가 돌아올 수 있다고 보기 때문에, `user.name`에서 "undefined일 수 있다"는 컴파일 에러가 난다.

notFound 소스코드 `packages/next/src/client/components/not-found.ts`

```ts
import {
  HTTP_ERROR_FALLBACK_ERROR_CODE,
  type HTTPAccessFallbackError,
} from './http-access-fallback/http-access-fallback'

const DIGEST = `${HTTP_ERROR_FALLBACK_ERROR_CODE};404`
// → 'NEXT_HTTP_ERROR_FALLBACK;404'

export function notFound(): never {
  const error = new Error(DIGEST) as HTTPAccessFallbackError
  ;(error as HTTPAccessFallbackError).digest = DIGEST

  throw error
}
```

### 3. try/catch로 감싸면 안 된다. 비상비상

```tsx
try {
  const user = await getUser(id)
  if (!user) notFound()
} catch (e) {
  console.log(e)   // notFound가 던진 예외까지 여기서 삼켜짐 → 404 화면이 안 뜸
}
```

일반 예외와 똑같이 콜스택을 타고 올라간다. 그래서 중간의 catch가 잡아 버리면 Next.js까지 도달하지 못한다. 꼭 근처에서 catch해야 한다면 catch 블록 맨 앞에 `unstable_rethrow(e)`를 넣어서 Next.js 내부 예외는 다시 던져줘야 한다.

### 4. 렌더링 경로 안에서 호출해야 한다

컴포넌트 본문이나, 컴포넌트가 await하는 함수 안에서 호출해야 한다. await 없이 흘려보낸 Promise 안에서 호출하면 아무도 그 예외를 받지 못하고 404 화면이 렌더링되지 않는다.

### 5. 호출할 수 있는 곳

- Server Component
- Server Function
- Route Handler

## not-found.tsx

```tsx
// app/not-found.tsx
import Link from 'next/link'

export default function NotFound() {
  return (
    <div>
      <h2>페이지를 찾을 수 없어요</h2>
      <Link href="/">홈으로</Link>
    </div>
  )
}
```

## not-found.tsx의 특징

### 1. 위치가 곧 범위이다

`notFound()`가 던진 예외는 가장 가까운 상위 `not-found.tsx`가 받는다. 끝까지 없으면 Next.js 기본 404 페이지가 나온다.

### 2. 루트 app/not-found.tsx

전체 사이트의 기본 404 페이지이고, 어떤 라우트에도 매칭되지 않는 URL도 전부 처리한다. 사이트 전체 페이지에 실리기 때문에 가볍게 만드는 게 좋다.

### 3. 기본은 server component이다

async로 만들어서 서버에서 데이터를 가져와서 보여줄 수 있다. 반대로 클라이언트 훅이 필요하면 client component로 만들고, 데이터도 클라이언트에서 가져와야 한다.

### 4. props를 받지 않는다

`params` 같은 게 안 넘어온다. "어떤 글이 없는지" 표시하려면 위에서 말한 것처럼, client component로 만들고 `usePathname`을 사용해야 한다.

## 컴포넌트 계층에서의 위치

```
layout
 └─ error 경계 (error.tsx)
     └─ Suspense 경계 (loading.tsx)
         └─ not-found 경계 (not-found.tsx)
             └─ page.tsx
```

`not-found.tsx`는 `loading.tsx`와 `page.tsx` 사이에 있다.

---

# error.tsx & global-error.tsx

`error.tsx`는 예상하지 못한 에러가 났을 때 대신 보여 줄 화면이다.

`global-error.tsx`는 그 `error.tsx`조차 잡지 못하는 루트 layout의 에러까지 잡는 최후의 화면이다.

`notFound()`가 던진 에러는 표식이 붙어 있어서 `not-found.tsx`로 가고, 일반 throw나 예상 못 한 버그 등만 `error.tsx`로 가게 된다.

## error.tsx 기본 형태

```tsx
// app/dashboard/error.tsx
'use client'   // ← 필수!

import { useEffect } from 'react'

export default function Error({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div>
      <h2>문제가 생겼어요</h2>
      <button onClick={() => retry()}>다시 시도</button>
    </div>
  )
}
```

## 왜 'use client'가 필수일까?

`not-found.tsx`는 기본이 server component였는데, `error.tsx`는 반드시 client component여야 한다. React에서 에러 처리를 할 때 Error Boundary는 클래스 컴포넌트로만 만들 수 있고, state를 바꿔서 대체 화면으로 전환한다. 이건 브라우저에서 동작하는 기능이다. Next.js는 우리가 만든 `error.tsx`를 그런 클래스 경계의 대체 화면(fallback)으로 사용한다. 즉 이 파일도 클라이언트에서 돌아가야 하는 것이다.

## 받는 props

### error: 던져진 값

타입이 `unknown`이다. client 컴포넌트에서는 `throw '문자열'`처럼 Error가 아닌 값도 던질 수 있기 때문이다.

### retry: 다시 시도

일시적인 네트워크 문제 같은 에러는 다시 하면 해결되기도 한다. `retry()`를 호출하면 경계 안쪽을 데이터부터 다시 가져와서 다시 렌더링한다. 성공하면 에러 화면이 정상 화면으로 바뀐다.

## error.tsx의 경계

한 세그먼트의 특수 파일은 이렇게 감싸진다.

```
layout.tsx               ← ❌ 같은 폴더의 error.tsx가 못 잡음
 └─ error.tsx 경계
     └─ loading.tsx
         └─ not-found.tsx
             └─ page.tsx  ← ✅ 잡음
```

`error.tsx`는 같은 폴더의 `layout.tsx`보다 안쪽에 있다. 그래서 같은 폴더 layout에서 난 에러는 못 잡는다..! layout에서 난 에러는 부모 폴더의 `error.tsx`가 잡는다..! 이와 같이 에러와 notFound는 위로 올라가는(버블링) 방식이닷!!

## global-error.tsx

위 규칙대로 가면 루트 `app/layout.tsx`의 에러는 누가 잡을까?? 그 위에 부모 폴더가 없으니, `global-error.tsx`가 그 역할을 하게 된다.

하지만 최상단에 있는 만큼, `<html>`, `<body>` 태그도 직접 써야 하고 CSS와 폰트가 적용되지 않아 직접 import해야 한다. 이와 같이 신경 써야 할 점이 많고, 루트 layout에서 에러가 날 일은 드물지만, 최후의 안전망으로 생각하고 구현한다.

## error.tsx가 못 잡는 것

| 상황 | error.tsx가 잡나? | 대신 |
| --- | --- | --- |
| Server/Client Component **렌더링 중** 에러 | ✅ |  |
| 같은 폴더 **layout.tsx** 에러 | ❌ | 부모 `error.tsx` |
| **루트 layout** 에러 | ❌ | `global-error.tsx` |
| **이벤트 핸들러** 에러 | ❌ | try/catch + state |
| **useEffect, 비동기 콜백** 에러 | ❌ | try/catch + state |
| `notFound()` | ❌ (일부러 안 잡음) | `not-found.tsx` |

---

# Error Boundary

직역: 에러 경계 → 에러가 퍼지는 걸 그 선에서 막아 주는 경계선이라는 뜻

Error Boundary는 자식 컴포넌트가 렌더링 중에 에러를 내면 그 부분만 대체 화면으로 바꿔 주는 React의 장치이다. 앱 전체가 하얗게 죽는 걸 막아 준다. 앞에서 배운 `error.tsx`, `not-found.tsx`도 전부 이 Error Boundary 위에서 동작한다.

## 예상된 에러 vs 잡히지 않은 예외

에러는 공식 문서에서 두 종류로 나눈다. Error Boundary는 이 중 두 번째만 담당한다.

|  | 예상된 에러 (Expected errors) | 잡히지 않은 예외 (Uncaught exceptions) |
| --- | --- | --- |
| 뜻 | 정상 동작 중에도 일어날 수 있는 일 | 원래 일어나면 안 되는 버그나 장애 |
| 예시 | 폼 입력값 검증 실패, 요청 실패, 데이터 없음 | 코드 버그, `undefined.name`, DB 다운 |
| 처리 방법 | **반환값으로 다루기** (throw 안 함) | **throw → Error Boundary가 잡음** |

server component에서도 마찬가지이다. 응답이 실패하면 throw 대신 에러 문구를 조건부로 return하면 된다. 데이터가 없는 경우는 1번에서 배운 `notFound()`를 사용한다.

> 💡 왜 이렇게 나눌까? Error Boundary로 넘기면 그 영역 **전체가 에러 화면으로 바뀐다.** 입력값 하나 틀렸다고 폼 전체가 사라지면 안 되겠죠..!! 예상된 에러는 화면을 유지한 채 **메시지만 보여 주는 게** 맞다.

## catchError: 폴더가 아니라 컴포넌트 단위 경계

`error.tsx`는 라우트 폴더 단위로만 경계를 만들 수 있다. 그런데 한 페이지 안에서도 컴포넌트 하나만 에러 화면으로 바꾸고 싶을 수 있다! 이럴 때 `catchError` 함수를 사용한다 ~~

```tsx
// app/widget-error-boundary.tsx
'use client'

import { catchError, type ErrorInfo } from 'next/error'

function Fallback(props: { title: string }, { error, retry }: ErrorInfo) {
  const message = error instanceof Error ? error.message : String(error)
  return (
    <div>
      <h3>{props.title}</h3>
      <p>{message}</p>
      <button onClick={() => retry()}>다시 시도</button>
    </div>
  )
}

export default catchError(Fallback)   // ← 경계 컴포넌트를 만들어 줌
```

쓰는 법

```tsx
import WidgetBoundary from './widget-error-boundary'

export default function Dashboard() {
  return (
    <>
      <Header />
      <WidgetBoundary title="차트를 불러오지 못했어요">
        <SalesChart />          {/* 여기만 에러 화면으로 바뀜 */}
      </WidgetBoundary>
      <RecentOrders />          {/* 이건 그대로 유지 */}
    </>
  )
}
```

---

# try/catch & 에러 처리

try/catch는 자바스크립트의 기본 문법이다.

아무 데나 쓰면 에러를 실수로 삼켜 버릴 수 있기 때문에, 안전하게 써야 한다!

## try/catch가 필요한 곳

### 1. 이벤트 핸들러, useEffect, 비동기 콜백

Error Boundary로 잡지 못하기 때문에 직접 잡아서 state로 화면에 반영한다.

### 2. 실패를 예상된 에러로 바꿀 때

외부 API나 DB는 실패하면 스스로 throw한다. 그럴 때 try/catch로 잡아서 반환값으로 바꿔 주는 용도로 사용한다.

이러면 화면 전체가 `error.tsx`로 바뀌지 않아요. 폼은 유지되고 메시지만 표시돼요.

## 위험: Next.js 내부 예외를 삼켜 버림

`notFound()`, `redirect()`, `permanentRedirect()`와 같은 함수들은 전부 throw로 동작한다. 그래서 try 블록 안에서 호출하면 catch가 잡아 버린다!

```tsx
'use server'
import { redirect } from 'next/navigation'

export async function createPost(formData) {
  try {
    await db.post.create({ ... })
    redirect('/posts')                 // ← throw됨
  } catch (e) {
    return { message: '작성 실패' }   // ← redirect를 "실패"로 착각하고 잡음 ❌
  }
}
```

따라서 throw하는 호출을 try 밖으로 빼거나, `unstable_rethrow`로 다시 던지거나, 그 자리에서 잡지 말고 에러를 위로 흘려보내는 방법 등으로 해결할 수 있다.

즉, 모든 곳에 try/catch를 써야 한다는 생각을 버리고, 적절한 때에만 사용하는 것이 맞다.

## 정리: 상황별로 뭘 쓰나

핵심은 "모든 에러를 Error Boundary로 보내지 않는 것! 일어날 수 있는 에러는 값으로 다뤄서 화면을 유지하고, 정말 예상 못 한 에러만 경계로 보낸다"

| 상황 | 쓰는 것 |
| --- | --- |
| 폼 검증 실패, 요청 실패 (예상된 에러) | **반환값** + `useActionState` / 조건부 렌더링 |
| 데이터 없음 | `notFound()` + `not-found.tsx` |
| 예상 못 한 렌더링 에러 (라우트 단위) | `error.tsx` |
| 예상 못 한 렌더링 에러 (컴포넌트 단위) | `catchError` |
| 루트 layout 에러 | `global-error.tsx` |
| 이벤트 핸들러, 비동기 에러 | try/catch + state |
| 이벤트 에러를 경계로 보내고 싶을 때 | `startTransition`으로 감싸기 |