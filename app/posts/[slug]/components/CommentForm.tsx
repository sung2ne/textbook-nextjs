'use client';

import { useActionState } from 'react';
import { addComment } from '@/actions/comment';

const initialState = { error: '', success: false };

export default function CommentForm({ postId }: { postId: number }) {
  const [state, formAction, isPending] = useActionState(
    addComment.bind(null, postId),
    initialState
  );

  return (
    <form action={formAction}>
      <textarea name="content" placeholder="댓글을 입력하세요" required />
      <button type="submit" disabled={isPending}>
        {isPending ? '작성 중...' : '댓글 달기'}
      </button>
      {state.error && <p style={{ color: 'red' }}>{state.error}</p>}
    </form>
  );
}
