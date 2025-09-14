import { useEffect, useState } from "react";

export default function EX9() {
  const [result, setResult] = useState<number[]>([]);
  type Callback = (item: number, index: number, arr: number[]) => number;
  function myMap(arr: number[], callback: Callback): number[] {
    const mapped: number[] = [];
    for (let i = 0; i < arr.length; i++) {
      mapped.push(callback(arr[i], i, arr));
    }
    return mapped;
  }
  const double: Callback = (item) => item * 2;

  useEffect(() => {
    const numbers: number[] = [1, 2, 3, 4, 5, 6];

    const mappedArr = myMap(numbers, double); 
    setResult(mappedArr);
  }, []);

  return (
    <div>
      <h3>Kết quả myMap:</h3>
      <p>{JSON.stringify(result)}</p>
    </div>
  );
}
