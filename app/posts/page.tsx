// "use client"가 없으면 Server Component

export default async function PostsPage() {
  // 이 코드는 서버에서 실행됩니다
  // 데이터베이스에 직접 접근하거나 API를 호출할 수 있습니다
  const posts = await fetch('https://api.example.com/posts').then((r) =>
    r.json()
  );

  return (
    <ul>
      {posts.map((post: { id: number; title: string }) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
