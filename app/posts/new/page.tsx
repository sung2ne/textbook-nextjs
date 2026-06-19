import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { createPost } from "@/lib/actions";

export default async function NewPostPage() {
  const session = await auth();
  if (!session) redirect("/login");

  return (
    <main className="container mx-auto px-4 py-8 max-w-3xl">
      <h2 className="text-2xl font-bold mb-8">새 글 작성</h2>
      <form action={createPost} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-2">
            제목
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="글 제목을 입력하세요"
          />
        </div>
        <div>
          <label htmlFor="content" className="block text-sm font-medium mb-2">
            내용 (마크다운 지원)
          </label>
          <textarea
            id="content"
            name="content"
            required
            rows={20}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
            placeholder="마크다운으로 내용을 입력하세요..."
          />
        </div>
        <div className="flex items-center gap-2">
          <input
            id="published"
            name="published"
            type="checkbox"
            className="rounded"
          />
          <label htmlFor="published" className="text-sm">
            즉시 공개
          </label>
        </div>
        <div className="flex gap-3">
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            발행하기
          </button>
          <a
            href="/posts"
            className="px-6 py-2 border rounded-lg hover:bg-gray-50"
          >
            취소
          </a>
        </div>
      </form>
    </main>
  );
}
