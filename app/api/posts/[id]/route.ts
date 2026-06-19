import { NextRequest, NextResponse } from 'next/server';

interface RouteParams {
  params: Promise<{ id: string }>;
}

// GET /api/posts/:id
export async function GET(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const postId = Number(id);

  // 실제로는 데이터베이스에서 조회
  const post = { id: postId, title: `게시글 ${postId}`, content: '내용' };

  if (!post) {
    return NextResponse.json({ error: '게시글을 찾을 수 없습니다.' }, { status: 404 });
  }

  return NextResponse.json(post);
}

// DELETE /api/posts/:id
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const postId = Number(id);

  // 실제로는 데이터베이스에서 삭제
  console.log(`게시글 ${postId} 삭제`);

  return NextResponse.json({ message: '삭제되었습니다.' });
}
