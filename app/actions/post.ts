'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function deletePost(slug: string) {
  await fetch(`https://api.example.com/posts/${slug}`, {
    method: 'DELETE',
  });

  // /posts 경로의 캐시를 무효화
  revalidatePath('/posts');

  redirect('/posts');
}
