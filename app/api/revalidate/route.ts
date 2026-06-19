import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get('secret');

  // 비밀 토큰 검증
  if (secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ error: '권한 없음' }, { status: 401 });
  }

  const path = searchParams.get('path') ?? '/posts';

  revalidatePath(path);

  return NextResponse.json({ revalidated: true, path });
}
