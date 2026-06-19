import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <h1 style={{ fontSize: '72px', margin: 0 }}>404</h1>
      <p>찾으시는 페이지가 없습니다.</p>
      <Link href="/">홈으로 돌아가기</Link>
    </div>
  );
}
