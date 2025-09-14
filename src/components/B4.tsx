import { useEffect, useState } from "react";
export default function EX4() {
  const [numbers, setNumbers] = useState<number[]>([]);
  useEffect(() => {
    let current = 1;
    const interval = setInterval(() => {
      setNumbers((prev) => [...prev, current]);
      current++;
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div>
      {numbers.map((n, idx) => (
        <p key={idx}>Số: {n}</p>
      ))}
    </div>
  );
}
