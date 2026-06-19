'use client';

import { deletePost } from '@/actions/post';
import { useTransition } from 'react';

interface Props {
  postId: number;
}

export default function DeleteButton({ postId }: Props) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      await deletePost(postId);
    });
  }

  return (
    <button onClick={handleDelete} disabled={isPending}>
      {isPending ? '삭제 중...' : '게시글 삭제'}
    </button>
  );
}
