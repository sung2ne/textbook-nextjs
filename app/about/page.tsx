async function getCompanyInfo() {
  const res = await fetch('https://api.example.com/company', {
    cache: 'force-cache', // 기본값이므로 생략 가능
  });
  return res.json();
}

export default async function AboutPage() {
  const info = await getCompanyInfo();
  return (
    <div>
      <h1>{info.name}</h1>
      <p>{info.description}</p>
    </div>
  );
}
