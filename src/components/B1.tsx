import { useState, useEffect } from "react";
export default function EX1() {
  const [result, setResult] = useState<number | null>(null);
  const calculate = (
    a: number,
    b: number,
    callback: (result: number) => void
  ) => {
    const sum: number = a + b;
    callback(sum);
  };

  const printResult = (sum: number) => {
    setResult(sum);
  };

  useEffect(() => {
    calculate(7, 5, printResult);
  }, []);

  return (
    <div>
      <h2>EX1 - Tính tổng với Callback</h2>
      {result !== null && <p>Kết quả: {result}</p>}
    </div>
  );
}
