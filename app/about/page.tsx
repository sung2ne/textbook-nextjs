// fetch 옵션을 주지 않으면 기본값은 force-cache (SSG처럼 동작)
async function getCompanyInfo() {
  const res = await fetch('https://api.example.com/company', {
    cache: 'force-cache', // 기본값이므로 생략해도 동일
  });
  return res.json();
}

export default async function AboutPage() {
  const info = await getCompanyInfo();

  return (
    <main>
      <h1>{info.name}</h1>
      <p>{info.description}</p>
      <p>설립: {info.foundedYear}년</p>
    </main>
  );
}
