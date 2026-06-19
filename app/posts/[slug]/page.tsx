import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { notFound } from "next/navigation";
import { CommentList } from "@/components/CommentList";
import { CommentForm } from "@/components/CommentForm";
import { DeletePostButton } from "@/components/DeletePostButton";
import Link from "next/link";
import { Suspense } from "react";

type Props = { params: Promise<{ slug: string }> };

export default async function PostPage({ params }: Props) {
  const { slug } = await params;

  const post = await prisma.post.findUnique({
    where: { slug },
    include: { author: { select: { id: true, name: true } } },
  });

  if (!post) notFound();

  const session = await auth();
  const isAuthor = session?.user?.id === post.author.id;

  return (
    <article className="container mx-auto px-4 py-12 max-w-3xl">
      <header className="mb-8">
        <div className="flex items-start justify-between">
          <h2 className="text-3xl font-bold">{post.title}</h2>
          {isAuthor && (
            <div className="flex gap-2 ml-4 flex-shrink-0">
              <Link
                href={`/posts/${slug}/edit`}
                className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200"
              >
                수정
              </Link>
              <DeletePostButton postId={post.id} />
            </div>
          )}
        </div>
        <p className="text-gray-500 mt-2">
          {post.author.name} ·{" "}
          {new Date(post.createdAt).toLocaleDateString("ko-KR")}
        </p>
      </header>

      <div className="prose prose-lg max-w-none mb-12">
        {post.content}
      </div>

      <section className="border-t pt-8">
        <h3 className="text-xl font-semibold mb-6">댓글</h3>
        <div className="mb-6">
          <CommentForm postId={post.id} />
        </div>
        <Suspense
          fallback={
            <div className="text-sm text-gray-500">댓글 불러오는 중...</div>
          }
        >
          <CommentList postId={post.id} postSlug={slug} />
        </Suspense>
      </section>
    </article>
  );
}
