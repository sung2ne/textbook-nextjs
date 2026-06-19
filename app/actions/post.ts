// Server Action에서 사용
'use server';
import { createPostInDB } from '@/lib/posts';

export async function createPost(formData: FormData) {
  const title = formData.get('title') as string;
  const content = formData.get('content') as string;
  return createPostInDB(title, content);
}
