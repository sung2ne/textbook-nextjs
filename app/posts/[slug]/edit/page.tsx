import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect, notFound } from "next/navigation";
import { updatePost } from "@/lib/actions";

type Props = { params: Promise<{ slug: string }> };

export default async function EditPostPage({ params }: Props) {
  const { slug } = await params;
  const session = await auth();

  if (!session) redirect("/login");

  const post = await prisma.post.findUnique({ where: { slug } });

  if (!post) notFound();

  // 작성자가 아니면 접근 불가
  if (post.authorId !== session.user?.id) {
    redirect(`/posts/${slug}`);
  }

  // updatePost에 postId를 bind로 고정
  const updatePostWithId = updatePost.bind(null, post.id);

  return (
    <main className="container mx-auto px-4 py-8 max-w-3xl">
      <h2 className="text-2xl font-bold mb-8">글 수정</h2>
      <form action={updatePostWithId} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-2">
            제목
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            defaultValue={post.title}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label htmlFor="content" className="block text-sm font-medium mb-2">
            내용
          </label>
          <textarea
            id="content"
            name="content"
            required
            rows={20}
            defaultValue={post.content}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <input
            id="published"
            name="published"
            type="checkbox"
            defaultChecked={post.published}
            className="rounded"
          />
          <label htmlFor="published" className="text-sm">
            공개
          </label>
        </div>
        <div className="flex gap-3">
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            저장하기
          </button>
          <a
            href={`/posts/${slug}`}
            className="px-6 py-2 border rounded-lg hover:bg-gray-50"
          >
            취소
          </a>
        </div>
      </form>
    </main>
  );
}
