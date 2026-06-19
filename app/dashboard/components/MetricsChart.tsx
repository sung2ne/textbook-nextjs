'use client';

import { useState, useEffect } from 'react';

export default function MetricsChart() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/api/metrics').then((r) => r.json()).then(setData);
    const id = setInterval(() => {
      fetch('/api/metrics').then((r) => r.json()).then(setData);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  // ...
}
