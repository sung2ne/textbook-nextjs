import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;

  const res = await fetch(`https://api.example.com/posts/${slug}`, {
    cache: 'no-store',
  });

  if (res.status === 404) {
    notFound(); // 404 페이지로 이동
  }

  const post = await res.json();

  return (
    <article>
      <h1>{post.title}</h1>
      <div>{post.content}</div>
    </article>
  );
}
