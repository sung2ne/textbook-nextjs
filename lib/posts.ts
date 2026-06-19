// 핵심 비즈니스 로직은 별도 파일에
export async function createPostInDB(title: string, content: string) {
  // 데이터베이스 저장 로직
  return { id: 1, title, content };
}
