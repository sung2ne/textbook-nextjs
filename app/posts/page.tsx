import { prisma } from '@/lib/prisma';

export default async function PostsPage() {
  // 출판된 게시글을 최신순으로 10개 가져옵니다
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { publishedAt: 'desc' },
    take: 10,
    include: {
      author: {
        select: { name: true }, // author의 name만 가져옵니다
      },
    },
  });

  return (
    <main>
      <h1>블로그</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <h2>{post.title}</h2>
            <p>작성자: {post.author.name}</p>
            <time>
              {post.publishedAt?.toLocaleDateString('ko-KR')}
            </time>
          </li>
        ))}
      </ul>
    </main>
  );
}
