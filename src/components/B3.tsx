import { useEffect, useState } from "react";
export default function EX3() {
  type Callback = (element: number, index: number) => void;
  function processArray(arr: number[], callback: Callback): void {
    arr.forEach((item, index) => {
      setTimeout(() => {
        callback(item, index);
      }, (index + 1) * 1000);
    });
  }

  const [results, setResults] = useState<number[]>([]);
  useEffect(() => {
    const numbers: number[] = [1, 2, 3, 4, 5];
    const temp: number[] = [];

    processArray(numbers, (element) => {
      temp.push(element);
      if (temp.length === numbers.length) {
        setResults([...temp]);
      }
    });
  }, []);

  return (
    <div>
      {results.map((num, idx) => (
        <p key={idx}>Phần tử thứ: {num}</p>
      ))}
    </div>
  );
}
