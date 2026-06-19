'use server';

// ... 기존 코드 ...

export async function deletePost(postId: number) {
  await db.post.delete({ where: { id: postId } });
  revalidatePath('/posts');
  redirect('/posts');
}
