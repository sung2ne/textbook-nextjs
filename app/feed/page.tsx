async function getLatestFeed() {
  const res = await fetch('https://api.example.com/feed', {
    cache: 'no-store', // 캐시하지 않음 - 항상 최신
  });
  return res.json();
}

export default async function FeedPage() {
  const items = await getLatestFeed();
  return (
    <ul>
      {items.map((item: { id: number; content: string }) => (
        <li key={item.id}>{item.content}</li>
      ))}
    </ul>
  );
}
