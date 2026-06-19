import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '블로그 목록 | My Blog',
  description: '최신 블로그 게시글을 확인하세요.',
};

export default function PostsPage() {
  return (
    <div>
      <h1>블로그</h1>
    </div>
  );
}
