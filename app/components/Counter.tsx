'use client';

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  console.log('현재 카운트:', count); // 브라우저 콘솔에 출력

  return (
    <button onClick={() => setCount((c) => c + 1)}>
      클릭: {count}
    </button>
  );
}
