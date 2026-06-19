'use client';

import { useActionState } from 'react';
import { createTodo } from '@/actions/todo';

const initialState = { error: undefined, success: false };

export default function AddTodoForm() {
  const [state, formAction, isPending] = useActionState(
    createTodo,
    initialState
  );

  return (
    <form action={formAction}>
      <div>
        <input
          name="title"
          type="text"
          placeholder="할 일을 입력하세요"
          disabled={isPending}
          style={{ padding: '8px', width: '300px' }}
        />
        <button type="submit" disabled={isPending}>
          {isPending ? '저장 중...' : '추가'}
        </button>
      </div>

      {state.error && (
        <p style={{ color: 'red', marginTop: '8px' }}>{state.error}</p>
      )}

      {state.success && (
        <p style={{ color: 'green', marginTop: '8px' }}>
          할 일이 추가되었습니다.
        </p>
      )}
    </form>
  );
}
