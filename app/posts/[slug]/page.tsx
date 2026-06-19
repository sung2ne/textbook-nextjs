async function getComments(slug: string) {
  const res = await fetch(`https://api.example.com/posts/${slug}/comments`, {
    cache: 'no-store',
  });
  return res.json();
}
