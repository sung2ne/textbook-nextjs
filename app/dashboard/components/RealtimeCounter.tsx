'use client';

import { useState, useEffect } from 'react';

interface Stats {
  visitors: number;
  pageViews: number;
  updatedAt: string;
}

export default function RealtimeCounter() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch('/api/stats');
        const data: Stats = await res.json();
        setStats(data);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();

    // 30초마다 갱신
    const interval = setInterval(fetchStats, 30_000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <p>불러오는 중...</p>;
  if (!stats) return <p>데이터를 가져오지 못했습니다.</p>;

  return (
    <div>
      <p>현재 방문자: {stats.visitors.toLocaleString()}명</p>
      <p>페이지 뷰: {stats.pageViews.toLocaleString()}</p>
      <p>마지막 갱신: {stats.updatedAt}</p>
    </div>
  );
}
