"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { revalidateTag } from "next/cache";
import { z } from "zod";

const postSchema = z.object({
  title: z.string().min(1, "제목을 입력해주세요").max(200, "제목이 너무 깁니다"),
  content: z.string().min(1, "내용을 입력해주세요"),
  published: z.boolean().default(false),
});

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function createPost(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("로그인이 필요합니다");
  }

  const raw = {
    title: formData.get("title") as string,
    content: formData.get("content") as string,
    published: formData.get("published") === "on",
  };

  const parsed = postSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.errors[0].message };
  }

  const slug = `${slugify(parsed.data.title)}-${Date.now()}`;

  const post = await prisma.post.create({
    data: {
      title: parsed.data.title,
      content: parsed.data.content,
      published: parsed.data.published,
      slug,
      authorId: session.user.id,
    },
  });

  // posts 태그의 캐시를 무효화
  revalidateTag("posts");

  redirect(`/posts/${post.slug}`);
}

export async function updatePost(postId: string, formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("로그인이 필요합니다");
  }

  // 작성자 확인
  const post = await prisma.post.findUnique({ where: { id: postId } });
  if (!post || post.authorId !== session.user.id) {
    throw new Error("수정 권한이 없습니다");
  }

  const raw = {
    title: formData.get("title") as string,
    content: formData.get("content") as string,
    published: formData.get("published") === "on",
  };

  const parsed = postSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.errors[0].message };
  }

  await prisma.post.update({
    where: { id: postId },
    data: {
      title: parsed.data.title,
      content: parsed.data.content,
      published: parsed.data.published,
    },
  });

  revalidateTag("posts");
  redirect(`/posts/${post.slug}`);
}

export async function deletePost(postId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("로그인이 필요합니다");
  }

  const post = await prisma.post.findUnique({ where: { id: postId } });
  if (!post || post.authorId !== session.user.id) {
    throw new Error("삭제 권한이 없습니다");
  }

  await prisma.post.delete({ where: { id: postId } });

  revalidateTag("posts");
  redirect("/posts");
}
