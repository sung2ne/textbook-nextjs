'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

function createSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9가-힣\s]/g, '')
    .replace(/\s+/g, '-')
    .trim();
}

export async function createPost(formData: FormData) {
  const title = formData.get('title') as string;
  const content = formData.get('content') as string;

  if (!title?.trim() || !content?.trim()) {
    throw new Error('제목과 내용을 입력해주세요.');
  }

  const slug = createSlug(title);

  const post = await prisma.post.create({
    data: {
      title: title.trim(),
      content: content.trim(),
      slug,
      published: true,
      publishedAt: new Date(),
      authorId: 'user-id-from-session', // 실제로는 세션에서 가져옵니다
    },
  });

  revalidatePath('/posts');
  redirect(`/posts/${post.slug}`);
}
