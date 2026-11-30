export { members } from "./data";

export type Mission = {
  id: string;
  explanationStep: string;
  title: string;
  question: string;
  block: string;
  before: string;
  after: string;
  check: string;
  // true면 실습 화면에 "JavaScript 끄기" 체크박스가 생김
  jsToggle?: boolean;
};

export const topics: { label: string; missions: Mission[] }[] = [
  {
    label: "Request Waterfalls",
    missions: [
      {
        id: "parallel",
        explanationStep: "parallel",
        title: "세 요청을 동시에 출발시키기",
        question:
          "영화 정보(0.8초), 리뷰(1.5초), 비슷한 작품(1초)을 차례로 기다리면 페이지는 언제 도착할까? 동시에 출발시키면?",
        block: "Promise.all로 한 번에 기다리기",
        before:
          "const movie = await getMovie(id);\nconst reviews = await getReviews(id);\nconst similar = await getSimilar(id);",
        after:
          "const [movie, reviews, similar] = await Promise.all([\n  getMovie(id),\n  getReviews(id),\n  getSimilar(id),\n]);",
        check:
          "기본 상태에서는 막대가 계단처럼 이어져 약 3.3초 뒤에 화면이 도착합니다. Promise.all을 쓰면 세 막대가 0초에서 함께 출발하고, 가장 느린 리뷰(1.5초)가 끝나는 시점에 도착합니다. 걸린 시간은 합이 아니라 최댓값이 됩니다.",
      },
      {
        id: "sequential",
        explanationStep: "sequential",
        title: "기다려야 하는 요청은 뒤로 빼기",
        question:
          "감독의 다른 작품은 영화 정보의 directorId가 있어야 조회할 수 있다. 순서는 못 바꿔도 제목을 먼저 보여줄 수 있을까?",
        block: "감독 작품을 Suspense 안의 자식으로 옮기기",
        before:
          "const movie = await getMovie(id);\nconst works = await getDirectorWorks(movie.directorId);\nreturn <>\n  <h2>{movie.title}</h2>\n  <WorkList items={works.items} />\n</>;",
        after:
          'const movie = await getMovie(id);\nreturn <>\n  <h2>{movie.title}</h2>\n  <Suspense fallback={<Loading label="감독의 다른 작품" />}>\n    <DirectorWorks directorId={movie.directorId} />\n  </Suspense>\n</>;',
        check:
          "두 요청은 어느 쪽이든 순서대로 실행되어 전체 시간은 약 2초로 같습니다. 블록을 넣으면 0.8초에 제목과 로딩 문구가 먼저 보이고, 감독 작품만 나중에 채워집니다. 의존 관계가 있는 요청은 순차가 맞고, 그 대신 기다리는 범위를 줄입니다.",
      },
    ],
  },
  {
    label: "Preloading Data",
    missions: [
      {
        id: "preload",
        explanationStep: "preload",
        title: "출연진 요청을 미리 출발시키기",
        question:
          "시청 가능 여부(1초)를 확인한 다음에야 출연진(1.5초)을 그린다. 결과가 필요해지기 전에 요청부터 보내 둘 수 있을까?",
        block: "preload(id)를 확인보다 먼저 호출",
        before:
          "const isAvailable = await checkIsAvailable(id);\nreturn isAvailable ? <Cast id={id} /> : null;",
        after:
          "preload(id);\nconst isAvailable = await checkIsAvailable(id);\nreturn isAvailable ? <Cast id={id} /> : null;",
        check:
          "기본 상태에서 출연진 요청은 1초에 출발해 2.5초에 끝납니다. preload를 먼저 호출하면 0초에 출발해 확인과 동시에 진행되고, Cast가 같은 요청을 이어받아 1.5초에 끝납니다. 출연진 막대의 요청 번호가 그대로인지도 확인해 보세요.",
      },
      {
        id: "dedupe",
        explanationStep: "preload-detail-1",
        title: "같은 데이터를 두 컴포넌트가 쓸 때",
        question:
          "헤더와 사이드바가 각각 getMovie(id)를 부르면 요청은 몇 번 나갈까?",
        block: "getMovie를 React.cache로 감싸기",
        before:
          "const getMovie = async (id: string) => { /* 0.8초 */ };\n\n// Header와 Sidebar가 각각 호출\nawait getMovie(id);",
        after:
          "const getMovie = cache(async (id: string) => { /* 0.8초 */ });\n\n// Header와 Sidebar가 각각 호출\nawait getMovie(id);",
        check:
          "기본 상태에서는 요청 #1, #2 두 번이 나갑니다. cache로 감싸면 같은 렌더링 안에서 같은 인자로 부른 결과를 공유해 두 컴포넌트 모두 요청 #1을 받습니다. fetch는 같은 요청을 자동으로 합치지만, DB나 직접 만든 함수는 React.cache가 필요합니다. preload가 동작하는 것도 이 덕분입니다.",
      },
    ],
  },
  {
    label: "Client Fetching",
    missions: [
      {
        id: "swr",
        explanationStep: "swr",
        title: "리뷰 수와 리뷰 목록이 같은 API를 부를 때",
        question:
          "두 Client Component가 각각 /api/reviews를 부르면 브라우저는 요청을 몇 번 보낼까?",
        block: "useEffect 대신 useSWR 같은 키로 읽기",
        before:
          "const [data, setData] = useState(null);\nuseEffect(() => {\n  fetcher('/api/reviews').then(setData);\n}, []);",
        after: "const { data } = useSWR('/api/reviews', fetcher);",
        check:
          "useEffect로 각각 부르면 두 컴포넌트가 요청 #1, #2를 따로 받습니다. 브라우저에 따라 같은 주소로 동시에 보낸 요청을 앞 요청이 끝날 때까지 붙잡아 두기도 해서, 두 번째 요청이 더 늦게 끝날 수 있습니다. useSWR로 같은 키를 읽으면 진행 중인 요청을 공유해 둘 다 요청 #1을 받습니다. TanStack Query의 useQuery도 같은 queryKey끼리 같은 방식으로 합칩니다.",
      },
      {
        id: "use-promise",
        explanationStep: "use-promise",
        title: "브라우저 워터폴을 서버로 옮기기",
        question:
          "Client Component인 영화 패널이 영화 정보를 받은 뒤 자식인 리뷰가 자기 데이터를 요청한다. 두 요청은 언제 출발할까?",
        block: "서버에서 Promise를 만들어 use()로 넘기기",
        before:
          "// MoviePanel ('use client')\nuseEffect(() => {\n  fetcher('/api/movie').then(setMovie);\n}, []);\nif (!movie) return <Loading />;\nreturn <Reviews />; // 이제야 Reviews의 useEffect가 /api/reviews 요청",
        after:
          "// page.tsx (서버)\nconst movie = getMovie(id);     // await 하지 않음\nconst reviews = getReviews(id); // await 하지 않음\n<Suspense fallback={<Loading />}>\n  <MoviePanel movie={movie} reviews={reviews} />\n</Suspense>\n\n// MoviePanel ('use client')\nconst m = use(movie);\nconst r = use(reviews);",
        check:
          "useEffect 방식은 영화 정보가 도착해야 리뷰 컴포넌트가 그려지고, 그제야 리뷰 요청이 출발해 약 2.3초 이상 걸립니다. 하이드레이션이 끝나야 첫 요청이 출발하는 것도 손해입니다. 서버에서 두 Promise를 만들어 넘기면 페이지 요청과 동시에 둘 다 출발하고, use()가 결과를 이어받아 약 1.5초에 끝납니다.",
      },
    ],
  },
  {
    label: "Data Mutations",
    missions: [
      {
        id: "form",
        explanationStep: "mutations",
        title: "onSubmit vs form action",
        question: "JavaScript가 꺼져 있어도 리뷰가 등록될까?",
        block: "Server Action을 form action에 연결",
        before:
          "'use client';\nconst [reviews, setReviews] = useState<string[]>([]);\n\n<form onSubmit={(e) => {\n  e.preventDefault();\n  const formData = new FormData(e.currentTarget);\n  setReviews([...reviews, String(formData.get('review'))]);\n}}>",
        after:
          "// actions.ts\n'use server';\nexport async function addReview(formData: FormData) {\n  const review = String(formData.get('review'));\n  await saveReview(review); // 쿠키에 저장\n  revalidatePath('/preview');\n}\n\n// page.tsx (서버 컴포넌트)\n<form action={addReview}>",
        check:
          "'JavaScript 끄기'를 켜고 두 결과를 비교해 보세요. onSubmit은 JavaScript로 돌아가는 함수라서 꺼져 있으면 눌러도 아무 일이 없습니다. form action에 Server Action을 넣으면 브라우저 기본 폼 제출(POST)로 서버에 가기 때문에 그대로 등록됩니다. 다시 실행해 보면 기본 상태는 useState에만 있던 리뷰가 사라지고, Server Action 쪽은 남아 있습니다.",
        jsToggle: true,
      },
      {
        id: "action-state",
        explanationStep: "mutation-state",
        title: "useActionState로 결과 돌려받기",
        question:
          "서버가 5자 미만 리뷰를 거절하면, 사용자는 그걸 알 수 있을까?",
        block: "useActionState로 에러 메시지 받기",
        before:
          "'use server';\nexport async function addReview(formData: FormData) {\n  const review = String(formData.get('review'));\n  if (review.length < 5) return; // 조용히 끝남\n  await saveReview(review);\n}\n\n<form action={addReview}>",
        after:
          "'use server';\nexport async function addReview(prev: State, formData: FormData) {\n  const review = String(formData.get('review'));\n  if (review.length < 5) return { error: '5자 이상 써 주세요.' };\n  await saveReview(review);\n  return { error: null };\n}\n\n'use client';\nconst [state, formAction, isPending] =\n  useActionState(addReview, { error: null });\n\n<form action={formAction}>\n  {state.error && <p>{state.error}</p>}",
        check:
          "'좋아요'처럼 짧게 써 보세요. 기본 상태는 서버가 거절해도 화면이 그대로라서 저장이 된 건지 안 된 건지 알 수 없습니다. useActionState를 쓰면 Server Action이 return한 값이 state로 들어와서 에러 메시지를 띄울 수 있고, isPending으로 처리 중인지도 알 수 있습니다. 액션의 첫 번째 인자가 이전 state로 바뀌는 것도 같이 보세요.",
      },
      {
        id: "form-status",
        explanationStep: "mutation-state",
        title: "useFormStatus는 어디서 불러야 할까?",
        question:
          "<form>을 그리는 컴포넌트 안에서 useFormStatus를 부르면 pending이 바뀔까?",
        block: "제출 버튼을 자식 컴포넌트로 분리",
        before:
          "'use client';\nfunction ReviewForm() {\n  const { pending } = useFormStatus(); // form 바깥!\n  return (\n    <form action={addReview}>\n      <input name=\"review\" />\n      <button disabled={pending}>\n        {pending ? '등록 중…' : '등록'}\n      </button>\n    </form>\n  );\n}",
        after:
          "function SubmitButton() {\n  const { pending } = useFormStatus(); // form 안쪽\n  return (\n    <button disabled={pending}>\n      {pending ? '등록 중…' : '등록'}\n    </button>\n  );\n}\n\nfunction ReviewForm() {\n  return (\n    <form action={addReview}>\n      <input name=\"review\" />\n      <SubmitButton />\n    </form>\n  );\n}",
        check:
          "서버가 1.5초 걸리는 동안 버튼을 보세요. useFormStatus는 자기를 감싸고 있는 <form>의 상태만 읽습니다. form을 return하는 컴포넌트는 그 form 바깥에 있어서 pending이 계속 false입니다. 버튼을 자식 컴포넌트로 빼면 '등록 중…'이 뜨고, 그동안 버튼도 눌리지 않습니다.",
      },
    ],
  },
];
