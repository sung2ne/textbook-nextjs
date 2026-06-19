import { getAllPosts } from "@/lib/posts";
import Link from "next/link";

export const metadata = {
  title: "블로그 글 목록",
  description: "모든 블로그 글을 확인하세요",
};

export default function PostsPage() {
  const posts = getAllPosts();

  return (
    <main className="container mx-auto px-4 py-12 max-w-3xl">
      <h2 className="text-3xl font-bold mb-8">블로그</h2>
      <div className="space-y-8">
        {posts.map((post) => (
          <article key={post.slug} className="border-b pb-8">
            <Link href={`/posts/${post.slug}`}>
              <h3 className="text-xl font-semibold hover:text-blue-600 transition-colors mb-2">
                {post.title}
              </h3>
            </Link>
            <p className="text-gray-500 text-sm mb-3">{post.date}</p>
            <p className="text-gray-700">{post.description}</p>
            <div className="flex gap-2 mt-3">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
