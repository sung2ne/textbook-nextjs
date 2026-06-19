import { NextRequest, NextResponse } from 'next/server';

interface Post {
  id: number;
  title: string;
  content: string;
  createdAt: string;
}

// 임시 데이터 (실제로는 데이터베이스를 사용합니다)
const posts: Post[] = [
  {
    id: 1,
    title: '첫 번째 글',
    content: '안녕하세요.',
    createdAt: '2025-01-01',
  },
  {
    id: 2,
    title: '두 번째 글',
    content: '반갑습니다.',
    createdAt: '2025-01-02',
  },
];

// GET /api/posts
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const limit = Number(searchParams.get('limit') ?? 10);

  return NextResponse.json(posts.slice(0, limit));
}

// POST /api/posts
export async function POST(request: NextRequest) {
  const body = await request.json();

  if (!body.title || !body.content) {
    return NextResponse.json(
      { error: '제목과 내용을 입력해주세요.' },
      { status: 400 }
    );
  }

  const newPost: Post = {
    id: posts.length + 1,
    title: body.title,
    content: body.content,
    createdAt: new Date().toISOString().split('T')[0],
  };

  posts.push(newPost);

  return NextResponse.json(newPost, { status: 201 });
}
