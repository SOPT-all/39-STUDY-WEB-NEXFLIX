import { readReviews } from '../../data';

// 미리보기에서 요청 시간을 비교하기 위해 1.5초 지연이 있습니다.

// 브라우저(Client Component)가 부르는 주소: GET /api/reviews
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  // 과제 해설의 "기본 코드" 상태를 흉내 냅니다. GET이 아무것도 반환하지 않으면 Next.js는 500 에러를 응답합니다.
  if (searchParams.get('mode') === 'empty') {
    return Response.json({ error: 'No response is returned from route handler' }, { status: 500 });
  }

  const reviews = await readReviews();
  return Response.json(reviews);
}
