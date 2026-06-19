"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const commentSchema = z.object({
  content: z
    .string()
    .min(1, "댓글 내용을 입력해주세요")
    .max(1000, "댓글은 1000자 이하로 작성해주세요"),
});

export async function createComment(postId: string, formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("로그인이 필요합니다");
  }

  const raw = { content: formData.get("content") as string };
  const parsed = commentSchema.safeParse(raw);

  if (!parsed.success) {
    return { error: parsed.error.errors[0].message };
  }

  await prisma.comment.create({
    data: {
      content: parsed.data.content,
      postId,
      authorId: session.user.id,
    },
  });

  // 현재 페이지의 캐시를 즉시 갱신
  revalidatePath(`/posts/[slug]`, "page");
}

export async function deleteComment(commentId: string, postSlug: string) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("로그인이 필요합니다");
  }

  const comment = await prisma.comment.findUnique({
    where: { id: commentId },
  });

  if (!comment) {
    throw new Error("댓글을 찾을 수 없습니다");
  }

  // 작성자 또는 관리자만 삭제 가능
  const isAdmin = (session.user as { role?: string }).role === "admin";
  if (comment.authorId !== session.user.id && !isAdmin) {
    throw new Error("삭제 권한이 없습니다");
  }

  await prisma.comment.delete({ where: { id: commentId } });

  revalidatePath(`/posts/${postSlug}`);
}
