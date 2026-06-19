// Client Component에서 이벤트를 직접 처리
'use client';

export default function Button({ label }: { label: string }) {
  function handleClick() {
    console.log('클릭!');
  }

  return <button onClick={handleClick}>{label}</button>;
}
