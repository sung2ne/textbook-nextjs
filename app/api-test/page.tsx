// Server Component
export default async function ApiTestPage() {
  // process.env.SECRET_KEY는 서버에서만 접근 가능
  const res = await fetch('https://api.example.com/data', {
    headers: {
      Authorization: `Bearer ${process.env.SECRET_KEY}`,
    },
  });
  const data = await res.json();
  return <div>{JSON.stringify(data)}</div>;
}
