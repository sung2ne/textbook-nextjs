// 이 페이지의 모든 fetch는 캐시하지 않습니다
export const dynamic = 'force-dynamic'; // = cache: 'no-store'

// 또는
export const revalidate = 60; // 이 페이지의 모든 fetch를 60초마다 재검증
