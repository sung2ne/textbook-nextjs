// 캐시 옵션 없음 = 기본값 force-cache = SSG처럼 동작

export default async function AboutPage() {
  const info = await fetch('https://api.example.com/company-info').then((r) =>
    r.json()
  );
  // ...
}
