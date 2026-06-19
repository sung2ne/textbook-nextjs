export const revalidate = 3600;

export default async function BlogListPage() {
  const posts = await fetch('https://api.example.com/posts').then((r) =>
    r.json()
  );
  // ...
}
