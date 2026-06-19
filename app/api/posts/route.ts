// Route Handler에서 동일한 로직 사용
import { createPostInDB } from '@/lib/posts';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const { title, content } = await request.json();
  const post = await createPostInDB(title, content);
  return NextResponse.json(post, { status: 201 });
}
