import Image from "next/image";

type Post = {
  title: string;
  thumbnail: string;
  author: string;
  date: string;
};

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="rounded-lg overflow-hidden border">
      {/* width와 height는 필수입니다 */}
      <Image
        src={post.thumbnail}
        alt={`${post.title} 썸네일`}
        width={800}
        height={450}
        className="w-full object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg">{post.title}</h3>
        <p className="text-sm text-gray-500 mt-1">
          {post.author} · {post.date}
        </p>
      </div>
    </article>
  );
}
