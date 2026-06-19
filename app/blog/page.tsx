async function getBlogPosts() {
  const res = await fetch('https://api.example.com/posts', {
    next: { revalidate: 3600 }, // 1시간마다 재검증
  });
  return res.json();
}

export default async function BlogPage() {
  const posts = await getBlogPosts();
  return (
    <div>
      {posts.map((post: { id: number; title: string; excerpt: string }) => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </div>
  );
}
