export default function PostsLoading() {
  return (
    <div>
      <h1>블로그</h1>
      <ul>
        {Array.from({ length: 5 }).map((_, i) => (
          <li
            key={i}
            style={{
              height: '80px',
              background: '#f0f0f0',
              marginBottom: '16px',
              borderRadius: '8px',
              animation: 'pulse 1.5s infinite',
            }}
          />
        ))}
      </ul>
    </div>
  );
}
