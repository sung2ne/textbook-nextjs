interface User {
  id: number;
  name: string;
  email: string;
}

interface Stats {
  posts: number;
  comments: number;
  likes: number;
}

async function getUser(id: number): Promise<User> {
  const res = await fetch(`https://api.example.com/users/${id}`, {
    cache: 'no-store',
  });
  return res.json();
}

async function getUserStats(id: number): Promise<Stats> {
  const res = await fetch(`https://api.example.com/users/${id}/stats`, {
    cache: 'no-store',
  });
  return res.json();
}

export default async function DashboardPage() {
  // 순차 실행: user 완료 후 stats 시작 → 총 시간 = user 시간 + stats 시간
  // const user = await getUser(1);
  // const stats = await getUserStats(1);

  // 병렬 실행: 동시에 시작 → 총 시간 = max(user 시간, stats 시간)
  const [user, stats] = await Promise.all([getUser(1), getUserStats(1)]);

  return (
    <div>
      <h1>{user.name}님의 대시보드</h1>
      <p>게시글: {stats.posts}개</p>
      <p>댓글: {stats.comments}개</p>
      <p>좋아요: {stats.likes}개</p>
    </div>
  );
}
