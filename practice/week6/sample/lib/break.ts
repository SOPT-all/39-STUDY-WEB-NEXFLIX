// 고장 스위치: 쿠키로 켜고 끕니다. (서버와 브라우저가 같이 읽어요)
// 랜덤이 아니라 스위치라서, 원하는 순간에 정확히 에러를 재현할 수 있어요.
export const breakSwitches = [
  { key: "similar", label: "비슷한 작품 서버 고장" },
  { key: "layout", label: "데모 레이아웃 고장" },
  { key: "main-layout", label: "헤더 레이아웃 고장" },
] as const;

export type BreakKey = (typeof breakSwitches)[number]["key"];

// 쿠키는 포트가 달라도 localhost끼리 공유돼요. sample과 mission을 같이 띄워도 섞이지 않게 앱 이름을 붙여요.
export const cookieName = (key: BreakKey) => `sample-broken-${key}`;
