import { auth } from "@/auth";

type Post = {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
};

async function getPost(id: string): Promise<Post> {
  // DB에서 게시글 조회 (예시)
  return {
    id,
    title: "샘플 게시글",
    content: "내용입니다.",
    authorId: "1",
    authorName: "홍길동",
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [post, session] = await Promise.all([getPost(id), auth()]);

  const isAuthor = session?.user?.id === post.authorId;

  return (
    <article className="container mx-auto p-8 max-w-3xl">
      <div className="flex items-start justify-between mb-6">
        <h2 className="text-3xl font-bold">{post.title}</h2>
        {isAuthor && (
          <div className="flex gap-2">
            <a
              href={`/posts/${id}/edit`}
              className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200"
            >
              수정
            </a>
            <button className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200">
              삭제
            </button>
          </div>
        )}
      </div>
      <p className="text-gray-500 mb-8">작성자: {post.authorName}</p>
      <div className="prose">{post.content}</div>
    </article>
  );
}
