"use client";

import { deletePost } from "@/lib/actions";

export function DeletePostButton({ postId }: { postId: string }) {
  const deleteWithId = deletePost.bind(null, postId);

  function handleClick(formData: FormData) {
    if (!confirm("정말 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.")) {
      return;
    }
    deleteWithId(formData);
  }

  return (
    <form action={handleClick}>
      <button
        type="submit"
        className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200"
      >
        삭제
      </button>
    </form>
  );
}
