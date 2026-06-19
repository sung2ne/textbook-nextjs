import { auth } from "@/auth";
import { createComment } from "@/lib/actions";
import Link from "next/link";

type CommentFormProps = {
  postId: string;
};

export async function CommentForm({ postId }: CommentFormProps) {
  const session = await auth();
  const createCommentWithPostId = createComment.bind(null, postId);

  if (!session) {
    return (
      <div className="p-4 bg-gray-50 rounded-lg text-center">
        <p className="text-sm text-gray-600">
          댓글을 작성하려면{" "}
          <Link href="/login" className="text-blue-600 hover:underline">
            로그인
          </Link>
          이 필요합니다.
        </p>
      </div>
    );
  }

  return (
    <form action={createCommentWithPostId} className="space-y-3">
      <div className="flex gap-3">
        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
          {session.user?.name?.charAt(0)}
        </div>
        <textarea
          name="content"
          required
          rows={3}
          className="flex-1 px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          placeholder={`${session.user?.name}님, 댓글을 입력하세요...`}
        />
      </div>
      <div className="flex justify-end">
        <button
          type="submit"
          className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          댓글 등록
        </button>
      </div>
    </form>
  );
}
