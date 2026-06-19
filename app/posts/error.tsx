'use client';

import { useEffect } from 'react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function PostsError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // 에러 로깅 서비스에 보고
    console.error('게시글 로드 에러:', error);
  }, [error]);

  return (
    <div
      style={{
        padding: '48px',
        textAlign: 'center',
      }}
    >
      <h2>게시글을 불러오지 못했습니다</h2>
      <p>{error.message}</p>
      <button
        onClick={reset}
        style={{
          marginTop: '16px',
          padding: '8px 24px',
          cursor: 'pointer',
        }}
      >
        다시 시도
      </button>
    </div>
  );
}
