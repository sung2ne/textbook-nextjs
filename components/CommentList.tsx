import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { deleteComment } from "@/lib/actions";

type CommentListProps = {
  postId: string;
  postSlug: string;
};

export async function CommentList({ postId, postSlug }: CommentListProps) {
  const [comments, session] = await Promise.all([
    prisma.comment.findMany({
      where: { postId },
      include: {
        author: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: "asc" },
    }),
    auth(),
  ]);

  if (comments.length === 0) {
    return (
      <p className="text-gray-500 text-sm py-4">
        아직 댓글이 없습니다. 첫 댓글을 남겨보세요.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => {
        const isOwner = session?.user?.id === comment.author.id;
        const isAdmin =
          (session?.user as { role?: string })?.role === "admin";
        const canDelete = isOwner || isAdmin;
        const deleteWithArgs = deleteComment.bind(
          null,
          comment.id,
          postSlug
        );

        return (
          <div
            key={comment.id}
            className="flex gap-3 p-4 bg-gray-50 rounded-lg"
          >
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
              {comment.author.name.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium">
                  {comment.author.name}
                </span>
                <span className="text-xs text-gray-400">
                  {new Date(comment.createdAt).toLocaleDateString("ko-KR")}
                </span>
              </div>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">
                {comment.content}
              </p>
              {canDelete && (
                <form action={deleteWithArgs} className="mt-2">
                  <button
                    type="submit"
                    className="text-xs text-red-500 hover:text-red-700"
                  >
                    삭제
                  </button>
                </form>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
