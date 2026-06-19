// Server Component
import SearchBox from '@/components/SearchBox'; // Client Component

export default async function PostsPage() {
  const posts = await fetch('https://api.example.com/posts').then((r) =>
    r.json()
  );

  return (
    <div>
      <SearchBox /> {/* Client Component를 포함 */}
      <ul>
        {posts.map((post: { id: number; title: string }) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}
