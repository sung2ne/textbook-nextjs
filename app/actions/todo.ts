'use server';

export async function createTodo(
  prevState: { error?: string; success?: boolean },
  formData: FormData
) {
  const title = formData.get('title') as string;

  // 유효성 검사 에러 → 상태로 반환
  if (!title?.trim()) {
    return { error: '할 일을 입력해주세요.' };
  }

  try {
    await saveTodoToDatabase({ title: title.trim() });
    return { success: true };
  } catch (err) {
    // 시스템 에러 → 에러 throw (error.tsx가 처리)
    throw new Error('저장 중 오류가 발생했습니다.');
  }
}

async function saveTodoToDatabase(data: { title: string }) {
  console.log('저장:', data);
}
