export const sources = {
  fetching: "https://nextjs.org/docs/app/getting-started/fetching-data",
  sequential:
    "https://nextjs.org/docs/app/getting-started/fetching-data#sequential-data-fetching",
  parallel:
    "https://nextjs.org/docs/app/getting-started/fetching-data#parallel-data-fetching",
  preload:
    "https://nextjs.org/docs/app/getting-started/fetching-data#preloading-data",
  cache:
    "https://nextjs.org/docs/app/getting-started/fetching-data#reusing-data-with-reactcache",
  client:
    "https://nextjs.org/docs/app/getting-started/fetching-data#client-components",
  clientGuide: "https://nextjs.org/docs/app/guides/client-side-data-fetching",
  routeHandlers: "https://nextjs.org/docs/app/getting-started/route-handlers",
  bff: "https://nextjs.org/docs/app/guides/backend-for-frontend",
  waterfalls:
    "https://nextjs.org/docs/app/guides/migrating/from-create-react-app#network-waterfalls",
  mutating: "https://nextjs.org/docs/app/getting-started/mutating-data",
  forms: "https://nextjs.org/docs/app/guides/forms",
  tanstackCompare:
    "https://tanstack.com/query/latest/docs/framework/react/comparison",
};

const parallelAnswer = (order: string[]) =>
  "const [" +
  order.join(", ") +
  "] = await Promise.all([\n" +
  order
    .map((name) => "  get" + name[0].toUpperCase() + name.slice(1) + "(id),")
    .join("\n") +
  "\n]);";

const permutations = (items: string[]): string[][] =>
  items.length <= 1
    ? [items]
    : items.flatMap((item, index) =>
        permutations([...items.slice(0, index), ...items.slice(index + 1)]).map(
          (rest) => [item, ...rest],
        ),
      );

export type Exercise = {
  id: string;
  title: string;
  /** 'statements': 함수 본문 안의 문장, 'module': 파일 전체 */
  kind: "statements" | "module";
  starter: string;
  answer: string;
  alternatives?: string[];
  explanation: string;
};

export const exercises: Exercise[] = [
  {
    id: "parallel",
    title: "워터폴 고치기",
    kind: "statements",
    starter:
      "const movie = await getMovie(id);\nconst reviews = await getReviews(id);\nconst similar = await getSimilar(id);",
    answer: parallelAnswer(["movie", "reviews", "similar"]),
    alternatives: permutations(["movie", "reviews", "similar"]).map(
      parallelAnswer,
    ),
    explanation:
      "세 요청은 서로의 결과가 필요 없습니다. 함수를 먼저 호출해 요청을 한꺼번에 출발시키고 Promise.all로 함께 기다리면, 걸리는 시간이 세 요청의 합(약 3.3초)에서 가장 느린 요청(약 1.5초)으로 줄어듭니다.",
  },
  {
    id: "preload",
    title: "출연진 미리 불러오기",
    kind: "statements",
    starter:
      "const isAvailable = await checkIsAvailable(id);\nreturn isAvailable ? <Cast id={id} /> : null;",
    answer:
      "preload(id);\nconst isAvailable = await checkIsAvailable(id);\nreturn isAvailable ? <Cast id={id} /> : null;",
    explanation:
      "preload는 결과를 기다리지 않고 출연진 요청만 먼저 출발시킵니다. getCast가 React.cache로 감싸져 있어서, 나중에 렌더링되는 Cast는 새 요청을 보내지 않고 이미 진행 중인 요청을 이어받습니다.",
  },
  {
    id: "route-handler",
    title: "GET /api/reviews 만들기",
    kind: "module",
    starter: "export async function GET() {\n  // TODO\n}",
    answer:
      "export async function GET() {\n  const reviews = await readReviews();\n  return Response.json(reviews);\n}",
    alternatives: [
      "export async function GET() {\n  return Response.json(await readReviews());\n}",
      "export async function GET(request: Request) {\n  const reviews = await readReviews();\n  return Response.json(reviews);\n}",
    ],
    explanation:
      "route.ts에서 HTTP 메서드 이름으로 함수를 내보내면 그 주소의 API가 됩니다. 아무것도 반환하지 않으면 Next.js는 500 에러를 응답합니다. Response.json으로 JSON을 돌려주면 Client Component의 useSWR이 그 결과를 받아 그립니다.",
  },
];

export type Slide = {
  id: string;
  title: string;
  topic: string;
  source: string;
  body?: string;
  paragraphs?: string[];
  points?: { title: string; detail: string }[];
  code?: string;
  codeNotes?: { code: string; detail: string }[];
  steps?: { title: string; detail: string; screen: string }[];
  note?: string;
  observation?: { detail: string; href: string };
};

export const slides: Slide[] = [
  {
    id: "fetching",
    title: "데이터는 어디서 가져올까?",
    topic: "Data Fetching",
    source: sources.fetching,
    body: "3주차에서 서버 컴포넌트가 기본값이라는 것을 배웠습니다. 그렇다면 영화 상세 페이지에 필요한 영화 정보와 리뷰는 어디서 가져와야 할까요? App Router에서는 서버 컴포넌트를 async 함수로 만들고, 렌더링하면서 바로 await 할 수 있습니다.",
    points: [
      {
        title: "fetch, ORM, DB 무엇이든",
        detail:
          "서버 컴포넌트 안에서는 fetch API로 외부 API를 부르거나, ORM·DB 클라이언트로 직접 조회할 수 있습니다.",
      },
      {
        title: "비밀 값은 서버에",
        detail:
          "서버 컴포넌트의 코드는 브라우저로 보내지지 않기 때문에 API 키나 쿼리 로직이 클라이언트 번들에 포함되지 않습니다.",
      },
      {
        title: "대신 기다리는 동안 막힌다",
        detail:
          "fetch는 기본적으로 캐시되지 않고, 요청이 끝날 때까지 그 컴포넌트의 렌더링을 막습니다. 무엇을 얼마나 기다리는지가 이번 주의 핵심입니다.",
      },
    ],
  },
  {
    id: "fetching-detail-1",
    title: "useEffect 없이 데이터를 그리는 법",
    topic: "Data Fetching",
    source: sources.fetching,
    paragraphs: [
      "React만 쓸 때는 컴포넌트가 먼저 빈 화면을 그리고, 마운트된 뒤 useEffect에서 요청을 보내고, 응답이 오면 상태를 바꿔 다시 그렸습니다. 로딩 상태와 에러 상태도 직접 관리해야 했습니다.",
      "서버 컴포넌트에서는 요청을 기다린 다음 완성된 결과로 한 번에 그립니다. 브라우저는 데이터가 이미 채워진 HTML을 받습니다.",
    ],
    code: "// app/movies/[id]/page.tsx (서버 컴포넌트)\nexport default async function Page({ params }: PageProps<'/movies/[id]'>) {\n  const { id } = await params;\n  const movie = await getMovie(id);\n  return <h1>{movie.title}</h1>;\n}",
    codeNotes: [
      {
        code: "async function Page",
        detail:
          "컴포넌트 자체를 async 함수로 만듭니다. 서버 컴포넌트에서만 가능합니다.",
      },
      {
        code: "await getMovie(id)",
        detail:
          "렌더링 도중 데이터를 기다립니다. 상태나 Effect 없이 결과를 바로 JSX에 씁니다.",
      },
    ],
  },
  {
    id: "fetching-detail-2",
    title: "같은 요청은 한 번만, 기다리는 동안은 Suspense",
    topic: "Data Fetching",
    source: sources.fetching,
    paragraphs: [
      "렌더링 트리 안에서 똑같은 fetch 요청은 자동으로 합쳐집니다(memoization). 그래서 데이터를 props로 길게 내려보내지 않고, 필요한 컴포넌트에서 직접 fetch 해도 요청이 중복되지 않습니다.",
      "요청이 끝날 때까지 렌더링이 막히기 때문에, 느린 데이터는 3주차에서 본 Suspense나 loading.tsx로 감싸 준비된 부분부터 보낼 수 있습니다. 이번 주에는 그보다 먼저, 요청들이 서로를 기다리게 만드는 실수를 살펴봅니다.",
    ],
  },
  {
    id: "fetching-client",
    title: "브라우저에서 가져와야 할 때도 있다",
    topic: "Data Fetching",
    source: sources.client,
    body: "대부분의 데이터는 서버 컴포넌트에서 가져오면 됩니다. 하지만 검색어 자동완성처럼 사용자의 입력에 따라 바뀌거나, 주기적으로 새로 받아야 하는 데이터는 브라우저에서 직접!! 요청해야 합니다.",
    points: [
      {
        title: "React의 use()",
        detail:
          "엄밀히는 브라우저에서 요청하는 방법이 아닙니다. 요청은 서버에서 출발시키고 Promise만 Client Component에 넘긴 뒤, use()로 결과를 꺼내 씁니다. 한 번 받으면 끝나는 데이터에 적합합니다.",
      },
      {
        title: "SWR · TanStack Query",
        detail:
          "브라우저 캐시를 여러 컴포넌트가 공유해야 할 때 씁니다. 중복 요청 합치기, 포커스 시 재검증, 주기적 갱신을 제공합니다.",
      },
      {
        title: "Route Handlers",
        detail:
          "브라우저가 요청을 보낼 API 주소를 Next.js 안에 만드는 방법입니다. 마지막 파트에서 함께 다룹니다.",
      },
    ],
  },
  {
    id: "waterfall",
    title: "await을 줄줄이 쓰면 생기는 일",
    topic: "Request Waterfalls",
    source: sources.parallel,
    body: "영화 상세 페이지에 영화 정보(0.8초), 리뷰(1.5초), 비슷한 작품(1초)이 필요합니다. 셋을 차례로 await 하면 요청은 앞 요청이 끝나야 출발합니다. 이렇게 요청이 폭포처럼 이어지는 것을 Request Waterfall이라고 합니다.",
    code: "const movie = await getMovie(id);     // 0.8초\nconst reviews = await getReviews(id); // 1.5초\nconst similar = await getSimilar(id); // 1초",
    steps: [
      {
        title: "0초",
        detail:
          "영화 정보 요청이 출발합니다. 리뷰와 비슷한 작품은 아직 출발하지 않았습니다.",
        screen: "아무것도 없음",
      },
      {
        title: "0.8초",
        detail: "영화 정보가 도착해야 리뷰 요청이 출발합니다.",
        screen: "아무것도 없음",
      },
      {
        title: "2.3초",
        detail: "리뷰가 도착해야 비슷한 작품 요청이 출발합니다.",
        screen: "아무것도 없음",
      },
      {
        title: "3.3초",
        detail: "세 요청이 모두 끝나고 페이지가 그려집니다.",
        screen: "영화 상세 페이지",
      },
    ],
    note: "세 요청은 서로의 결과가 전혀 필요 없는데도, 코드를 쓴 순서 때문에 줄을 서서 기다렸습니다.",
  },
  {
    id: "waterfall-detail-1",
    title: "워터폴은 브라우저에서도 생긴다",
    topic: "Request Waterfalls",
    source: sources.waterfalls,
    paragraphs: [
      "React SPA에서 흔한 패턴은 부모가 마운트된 뒤 useEffect로 데이터를 가져오고, 데이터가 오면 자식을 그리고, 자식이 마운트된 뒤 또 자기 데이터를 가져오는 것입니다. 자식의 요청은 부모의 요청이 끝나야 시작될 수 있어서 브라우저와 서버 사이를 여러 번 왕복합니다.",
      "Next.js에서는 데이터 조회를 서버로 옮겨 이런 클라이언트-서버 왕복을 없앨 수 있습니다. 그런데 서버 안에서도 await을 차례로 쓰면 같은 모양의 워터폴이 생깁니다. 위치만 서버로 옮겼을 뿐, 순서 문제는 그대로 남아 있는 셈입니다.",
    ],
  },
  {
    id: "parallel",
    title: "동시에 출발시키기: Promise.all",
    topic: "Request Waterfalls",
    source: sources.parallel,
    body: "요청은 함수를 호출하는 순간 출발합니다. await은 결과를 기다리는 지점일 뿐입니다. 그래서 세 함수를 먼저 모두 호출하고, Promise.all로 한꺼번에 기다리면 세 요청이 동시에 진행됩니다.",
    code: "const [movie, reviews, similar] = await Promise.all([\n  getMovie(id),\n  getReviews(id),\n  getSimilar(id),\n]);",
    codeNotes: [
      {
        code: "getMovie(id), getReviews(id), getSimilar(id)",
        detail:
          "배열을 만드는 순간 세 함수가 모두 호출되어 요청 세 개가 0초에 함께 출발합니다.",
      },
      {
        code: "await Promise.all([...])",
        detail:
          "세 요청이 모두 끝날 때까지 기다립니다. 걸리는 시간은 세 요청의 합이 아니라 가장 느린 요청의 시간입니다.",
      },
    ],
    observation: {
      detail:
        "기본 상태와 Promise.all 블록을 넣은 상태의 타임라인 막대를 비교해 보세요. 막대가 계단처럼 이어지는지, 0초에서 나란히 출발하는지가 핵심입니다.",
      href: "/lab?step=parallel",
    },
  },
  {
    id: "parallel-detail-1",
    title: "Promise.all을 쓸 때 알아둘 것",
    topic: "Request Waterfalls",
    source: sources.parallel,
    points: [
      {
        title: "하나가 실패하면 전부 실패",
        detail:
          "Promise.all은 요청 하나만 실패해도 전체가 실패합니다. 일부 실패를 허용하려면 Promise.allSettled를 사용합니다.",
      },
      {
        title: "여전히 가장 느린 요청을 기다린다",
        detail:
          "세 요청이 모두 끝나야 화면이 나옵니다. 리뷰만 느리다면 리뷰를 별도 컴포넌트로 나누고 Suspense로 감싸 먼저 준비된 부분부터 보낼 수 있습니다.",
      },
      {
        title: "형제 컴포넌트는 이미 병렬",
        detail:
          "각자 데이터를 가져오는 형제 서버 컴포넌트는 동시에 렌더링됩니다. 레이아웃과 페이지도 병렬로 렌더링됩니다. 워터폴은 주로 한 컴포넌트 안에서 await을 이어 쓸 때 생깁니다.",
      },
    ],
  },
  {
    id: "sequential",
    title: "기다려야만 하는 요청도 있다",
    topic: "Request Waterfalls",
    source: sources.sequential,
    body: "감독의 다른 작품은 영화 정보에 들어 있는 directorId가 있어야 조회할 수 있습니다. 이런 의존 관계가 있으면 순차 조회가 맞습니다. 대신 뒤의 요청을 기다리는 범위를 줄일 수 있습니다.",
    code: "const movie = await getMovie(id);\nreturn (\n  <>\n    <h1>{movie.title}</h1>\n    <Suspense fallback={<p>불러오는 중…</p>}>\n      <DirectorWorks directorId={movie.directorId} />\n    </Suspense>\n  </>\n);",
    codeNotes: [
      {
        code: "await getMovie(id)",
        detail: "directorId를 얻으려면 이 요청은 기다려야 합니다.",
      },
      {
        code: "<DirectorWorks directorId={movie.directorId} />",
        detail:
          "두 번째 조회를 자식 컴포넌트 안으로 옮기고 Suspense로 감쌉니다. 제목은 먼저 보내고 감독 작품만 나중에 채웁니다.",
      },
    ],
    observation: {
      detail:
        "두 상태 모두 전체 시간은 약 2초입니다. 그런데 제목이 보이는 시점은 어떻게 달라지는지 확인해 보세요.",
      href: "/lab?step=sequential",
    },
  },
  {
    id: "sequential-example",
    title: "순서는 그대로, 보이는 시점은 앞으로",
    topic: "Request Waterfalls",
    source: sources.sequential,
    body: "의존 관계가 있는 두 요청을 페이지 하나에서 모두 기다릴 때와, 뒤 요청을 Suspense 안의 자식으로 옮겼을 때를 비교합니다.",
    steps: [
      {
        title: "0초",
        detail: "영화 정보 요청이 출발합니다.",
        screen: "아무것도 없음",
      },
      {
        title: "0.8초",
        detail:
          "영화 정보가 도착하고 directorId로 감독 작품 요청이 출발합니다. Suspense가 있으면 이때 제목과 fallback을 먼저 보냅니다.",
        screen: "제목 + 감독 작품 불러오는 중…",
      },
      {
        title: "2.0초",
        detail: "감독 작품이 도착하면 fallback 자리를 실제 목록으로 바꿉니다.",
        screen: "제목 + 감독의 다른 작품",
      },
    ],
    note: "Suspense가 없으면 0.8초 단계를 건너뛰고 2.0초에 한 번에 나타납니다.",
  },
  {
    id: "preload",
    title: "필요해지기 전에 미리 출발시키기",
    topic: "Preloading Data",
    source: sources.preload,
    body: "시청 가능 여부를 확인한 뒤에야 출연진을 그린다고 해봅시다. 출연진 요청에 필요한 id는 처음부터 알고 있는데도, 확인이 끝나야 Cast가 렌더링되고 그제야 요청이 출발합니다.",
    code: "// cast.tsx\nexport const preload = (id: string) => {\n  void getCast(id);\n};\n\n// page.tsx\npreload(id);\nconst isAvailable = await checkIsAvailable(id);\nreturn isAvailable ? <Cast id={id} /> : null;",
    codeNotes: [
      {
        code: "void getCast(id)",
        detail:
          "결과를 기다리지 않고 요청만 출발시킵니다. void는 반환된 Promise를 일부러 쓰지 않는다는 표시입니다.",
      },
      {
        code: "preload(id)",
        detail:
          "막히는 작업(checkIsAvailable) 전에 호출해 출연진 요청을 0초에 출발시킵니다.",
      },
    ],
    observation: {
      detail:
        "출연진 막대가 1초에서 출발하는지, 0초에서 출발하는지 비교해 보세요. 요청 번호도 함께 보면 Cast가 새 요청을 보냈는지 알 수 있습니다.",
      href: "/lab?step=preload",
    },
  },
  {
    id: "preload-detail-1",
    title: "같은 요청을 두 번 보내지 않으려면",
    topic: "Preloading Data",
    source: sources.cache,
    body: "preload가 의미 있으려면, 나중에 Cast가 같은 함수를 부를 때 새 요청을 보내지 않고 미리 출발한 요청을 이어받아야 합니다. 그래서 데이터 함수는 같은 호출을 합칠 수 있어야 합니다.",
    points: [
      {
        title: "fetch",
        detail: "같은 렌더링 안에서 똑같은 fetch 요청은 자동으로 합쳐집니다.",
      },
      {
        title: "ORM·DB·직접 만든 함수",
        detail:
          "React.cache로 감쌉니다. 같은 요청(렌더링) 안에서 같은 인자로 부르면 같은 결과를 공유합니다. 다른 사용자의 요청과는 공유하지 않습니다.",
      },
      {
        title: "Cache Components를 쓴다면",
        detail:
          "데이터 함수에 'use cache'를 붙입니다. cookies() 같은 요청 정보를 읽는 함수라면 'use cache: private'을 씁니다.",
      },
    ],
    observation: {
      detail:
        "헤더와 사이드바가 같은 getMovie(id)를 부를 때, React.cache 유무에 따라 요청 번호가 어떻게 달라지는지 확인해 보세요.",
      href: "/lab?step=dedupe",
    },
  },
  {
    id: "preload-detail-2",
    title: "preload는 어디에 둘까?",
    topic: "Preloading Data",
    source: sources.preload,
    paragraphs: [
      "preload 함수는 그 데이터를 실제로 쓰는 컴포넌트 옆에 둡니다. 나중에 Cast를 옮기거나 지울 때 preload도 함께 찾기 쉽습니다.",
      'Promise.all이 "이미 동시에 필요한 요청들"을 묶는다면, preload는 "나중에 필요해질 요청"을 앞으로 당깁니다. 둘 다 요청이 출발하는 시점을 앞당겨 워터폴을 없앤다는 점은 같습니다.',
    ],
  },
  {
    id: "route-handlers",
    title: "브라우저가 부를 주소 만들기: Route Handlers",
    topic: "Client Fetching",
    source: sources.routeHandlers,
    body: "Client Component가 브라우저에서 데이터를 요청하려면 요청을 받을 주소가 필요합니다. app 폴더 안의 route.ts에서 HTTP 메서드 이름으로 함수를 내보내면 그 경로가 API가 됩니다.",
    code: "// app/api/reviews/route.ts\nexport async function GET() {\n  const reviews = await readReviews();\n  return Response.json(reviews);\n}",
    points: [
      {
        title: "Web 표준 Request · Response",
        detail:
          "GET, POST, PUT, PATCH, DELETE 등을 지원하고, 웹 표준 Request·Response API를 그대로 씁니다.",
      },
      {
        title: "기본적으로 캐시하지 않는다",
        detail:
          "Route Handler는 기본적으로 캐시되지 않습니다. GET은 설정으로 캐시를 켤 수 있습니다.",
      },
      {
        title: "page.tsx와 같은 자리에는 못 둔다",
        detail:
          "app/page.tsx와 app/route.ts는 충돌합니다. 보통 app/api/ 아래에 둡니다.",
      },
    ],
  },
  {
    id: "route-handlers-detail-1",
    title: "서버 컴포넌트에서는 Route Handler를 부르지 않는다",
    topic: "Client Fetching",
    source: sources.bff,
    body: "Route Handler는 브라우저를 위한 주소입니다. 서버 컴포넌트는 이미 서버에 있으니 데이터 함수를 직접 부르면 됩니다.",
    code: "// ❌ 서버 컴포넌트에서 자기 API를 fetch\nconst res = await fetch('http://localhost:3000/api/reviews');\nconst reviews = await res.json();\n\n// ✅ 데이터 함수를 바로 호출\nconst reviews = await readReviews();",
    codeNotes: [
      {
        code: "fetch('…/api/reviews')",
        detail:
          "같은 서버 안에서 자기한테 HTTP 요청을 한 번 더 보내는 셈입니다. 요청을 만들고, 받고, JSON으로 바꿨다가 다시 푸는 비용만 늘어납니다.",
      },
      {
        code: "pnpm build",
        detail:
          "빌드할 때도 미리 렌더링하는 페이지의 서버 컴포넌트는 실행됩니다. 그런데 서버는 빌드가 끝나고 pnpm start를 해야 뜨기 때문에, 요청을 받을 곳이 없어 빌드가 실패합니다.",
      },
      {
        code: "readReviews()",
        detail:
          "Route Handler도 결국 안에서 이 함수를 부릅니다. 서버 컴포넌트는 중간 단계 없이 바로 부르면 됩니다.",
      },
    ],
  },
  {
    id: "swr",
    title: "SWR · TanStack Query는 언제 쓸까?",
    topic: "Client Fetching",
    source: sources.clientGuide,
    body: "여러 Client Component가 같은 데이터를 쓰고, 그 데이터를 브라우저에서 계속 최신으로 유지해야 할 때 데이터 페칭 라이브러리를 씁니다.",
    code: "'use client';\nimport useSWR from 'swr';\n\nconst { data, error, isLoading } = useSWR('/api/reviews', fetcher);\n\n// TanStack Query\nconst { data } = useQuery({ queryKey: ['reviews'], queryFn: getReviews });",
    points: [
      {
        title: "같은 키는 한 번만 요청",
        detail:
          "같은 키를 읽는 컴포넌트가 여럿이어도 진행 중인 요청을 공유하고 결과를 캐시합니다.",
      },
      {
        title: "알아서 다시 가져오기",
        detail:
          "창에 다시 포커스했을 때, 네트워크가 다시 연결됐을 때, 일정 간격마다 데이터를 다시 검증할 수 있습니다.",
      },
      {
        title: "꼭 필요할 때만",
        detail:
          "한 번 읽고 끝나는 데이터라면 라이브러리 없이 서버 컴포넌트나 use()로 충분합니다.",
      },
    ],
    observation: {
      detail:
        "리뷰 수와 리뷰 목록이 같은 /api/reviews를 부를 때, useEffect와 useSWR에서 브라우저가 보낸 요청 번호를 비교해 보세요.",
      href: "/lab?step=swr",
    },
  },
  {
    id: "swr-vs-tanstack",
    title: "그럼 SWR과 TanStack Query는 뭐가 다를까?",
    topic: "Client Fetching",
    source: sources.tanstackCompare,
    body: "같은 키를 한 번만 요청하고, 포커스하면 다시 가져오는 건 둘 다 똑같습니다. 차이는 데이터를 바꾼 다음 캐시를 얼마나 꼼꼼하게 관리해 주느냐에서 납니다.",
    code: "// SWR: 리뷰 등록 후 다시 가져오기\nconst { trigger } = useSWRMutation('/api/reviews', postReview);\nawait trigger(review);\nmutate('/api/reviews');\n\n// TanStack Query: 등록 후 관련 캐시 한 번에 무효화\nconst queryClient = useQueryClient();\nconst { mutate } = useMutation({\n  mutationFn: postReview,\n  onSuccess: () =>\n    queryClient.invalidateQueries({ queryKey: ['reviews'] }),\n});",
    points: [
      {
        title: "SWR: 가볍고 단순하게",
        detail:
          "Next.js를 만든 Vercel이 만들었습니다. useSWR 하나로 거의 끝나고, 주소 문자열을 그대로 키로 씁니다. 읽기 위주의 화면이라면 이걸로 충분합니다.",
      },
      {
        title: "TanStack Query: 서버 상태 관리 도구",
        detail:
          "['reviews', id] 같은 배열 키로 관련 캐시를 묶어서 한 번에 무효화할 수 있습니다. staleTime·gcTime으로 캐시 수명을 정하고, 무한 스크롤·요청 취소·DevTools도 기본으로 있습니다.",
      },
      {
        title: "데이터를 바꾸는 일이 많다면",
        detail:
          "useMutation은 onMutate·onError·onSettled 단계가 나뉘어 있어서 화면을 먼저 바꾸고(Optimistic Update) 실패하면 되돌리는 흐름을 짜기 편합니다. SWR도 가능하지만 직접 챙길 게 더 많습니다.",
      },
      {
        title: "고르는 기준",
        detail:
          "조회가 대부분이고 가볍게 쓰고 싶으면 SWR, 등록·수정이 잦고 캐시를 세밀하게 다뤄야 하면 TanStack Query. 둘 다 아니면 서버 컴포넌트로 충분합니다.",
      },
    ],
  },
  {
    id: "use-promise",
    title: "서버에서 출발시키고 브라우저에서 받기: use()",
    topic: "Client Fetching",
    source: sources.client,
    body: "Client Component가 데이터를 써야 한다고 해서 요청까지 브라우저에서 시작할 필요는 없습니다. 브라우저에서 시작하면 하이드레이션이 끝나야 첫 요청이 출발하고, 부모가 데이터를 받아야 자식이 요청하는 브라우저 워터폴도 생깁니다. 서버 컴포넌트에서 요청을 시작하고 await 하지 않은 Promise를 props로 넘기면, Client Component는 use()로 결과를 꺼냅니다.",
    code: "// page.tsx (서버)\nconst reviews = getReviews(id); // await 하지 않음\nreturn (\n  <Suspense fallback={<p>불러오는 중…</p>}>\n    <ReviewPanel reviews={reviews} />\n  </Suspense>\n);\n\n// review-panel.tsx\n'use client';\nconst { items } = use(reviews);",
    codeNotes: [
      {
        code: "getReviews(id)",
        detail:
          "페이지 요청을 처리하는 순간 조회가 출발합니다. HTML이나 JavaScript가 브라우저에 도착할 때까지 기다리지 않습니다.",
      },
      {
        code: "use(reviews)",
        detail:
          "Promise가 끝날 때까지 가장 가까운 Suspense의 fallback을 보여주고, 결과가 스트리밍되면 목록을 그립니다.",
      },
    ],
    observation: {
      detail:
        "부모가 영화 정보를 받은 뒤 자식이 리뷰를 요청하는 useEffect 방식과, 서버에서 두 요청을 출발시키는 use() 방식의 막대 시작점을 비교해 보세요.",
      href: "/lab?step=use-promise",
    },
  },
  {
    id: "summary",
    title: "그래서 데이터는 어떻게 가져올까?",
    topic: "Client Fetching",
    source: sources.fetching,
    points: [
      {
        title: "기본은 서버 컴포넌트에서 await",
        detail:
          "데이터가 필요한 컴포넌트에서 직접 가져옵니다. 같은 요청은 fetch 메모이제이션이나 React.cache로 합쳐집니다.",
      },
      {
        title: "서로 상관없는 요청은 동시에",
        detail:
          "한 컴포넌트 안에서 await을 이어 쓰지 말고 Promise.all로 함께 출발시킵니다.",
      },
      {
        title: "의존하는 요청은 기다리는 범위를 줄이기",
        detail:
          "뒤의 요청을 자식 컴포넌트로 옮기고 Suspense로 감쌉니다. 미리 알 수 있는 요청은 preload로 앞당깁니다.",
      },
      {
        title: "브라우저에서는 꼭 필요할 때만",
        detail:
          "사용자 입력에 따라 바뀌거나 계속 갱신해야 하는 데이터는 Route Handler와 SWR·TanStack Query를, 서버가 시작한 요청을 넘길 때는 use()를 씁니다.",
      },
    ],
  },
  {
    id: "mutations",
    title: "잠깐, 데이터를 바꿀 때는?",
    topic: "Data Mutations",
    source: sources.mutating,
    body: "지금까지는 데이터를 가져오는 쪽이었고, 리뷰 등록처럼 데이터를 바꿀 때는 Server Action을 씁니다. 'use server' 파일에서 export한 async 함수를 <form action>에 넣으면, 폼을 제출할 때 그 함수가 서버에서 실행됩니다.",
    code: "// actions.ts\n'use server';\nexport async function addReview(formData: FormData) {\n  const review = String(formData.get('review'));\n  await saveReview(review);\n  revalidatePath('/movies/4');\n}\n\n// page.tsx (서버 컴포넌트)\n<form action={addReview}>\n  <input name=\"review\" />\n  <button>등록</button>\n</form>",
    codeNotes: [
      {
        code: "formData.get('review')",
        detail:
          "input의 name으로 값을 꺼냅니다. onChange + useState로 값을 따로 들고 있지 않아도 됩니다.",
      },
      {
        code: "revalidatePath",
        detail:
          "저장한 다음 이 경로를 다시 렌더링해서 바뀐 데이터를 보여줍니다.",
      },
      {
        code: "<form action={addReview}>",
        detail:
          "JavaScript가 아직 안 불러와졌거나 꺼져 있어도 제출됩니다. 이걸 progressive enhancement라고 부릅니다.",
      },
    ],
    observation: {
      detail:
        "미리보기의 JavaScript를 끄고, onSubmit 폼과 Server Action 폼이 어떻게 다른지 봅니다.",
      href: "/lab?step=form",
    },
  },
  {
    id: "mutation-state",
    title: "제출 결과와 진행 상태 보여주기",
    topic: "Data Mutations",
    source: sources.forms,
    body: "저장은 서버가 하더라도, 사용자는 등록이 됐는지, 안 됐다면 왜인지, 아직 처리 중인지 알아야 합니다. React 19에 이럴 때 쓰는 hook이 두 개 있습니다.",
    points: [
      {
        title: "useActionState",
        detail:
          "Server Action이 return한 값을 state로 받습니다. 검증 에러를 보여줄 때 씁니다. 대신 액션이 첫 번째 인자로 이전 state를 받게 되고, isPending으로 처리 중인지도 알 수 있습니다.",
      },
      {
        title: "useFormStatus",
        detail:
          "자기를 감싸고 있는 <form>의 제출 상태(pending)를 읽습니다. 그래서 form을 그리는 컴포넌트가 아니라 form 안에 들어가는 제출 버튼 같은 자식에서 불러야 합니다.",
      },
    ],
    observation: {
      detail:
        "useActionState가 있을 때와 없을 때 에러가 어떻게 보이는지, useFormStatus를 어디서 부르냐에 따라 버튼이 어떻게 달라지는지 봅니다.",
      href: "/lab?step=action-state",
    },
  },
];
