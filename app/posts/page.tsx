// Server Component
import PostCard from '@/components/PostCard'; // Client Component

interface Post {
  id: number;
  title: string;
  excerpt: string;
  publishedAt: string; // Date를 string으로 변환해서 전달
}

export default async function PostsPage() {
  const posts: Post[] = await fetch('https://api.example.com/posts').then(
    (r) => r.json()
  );

  return (
    <div>
      {posts.map((post) => (
        // ✅ 숫자, 문자열, 객체(직렬화 가능한), 배열은 prop으로 전달 가능
        <PostCard
          key={post.id}
          id={post.id}
          title={post.title}
          excerpt={post.excerpt}
          publishedAt={post.publishedAt} // string으로 이미 변환됨
        />
      ))}
    </div>
  );
}
