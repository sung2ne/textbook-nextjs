import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // URL 파라미터
  const { searchParams } = new URL(request.url);
  const page = searchParams.get('page') ?? '1';

  // 헤더
  const authHeader = request.headers.get('Authorization');

  // 쿠키
  const token = request.cookies.get('session')?.value;

  return NextResponse.json({
    page,
    authenticated: !!authHeader || !!token,
  });
}
