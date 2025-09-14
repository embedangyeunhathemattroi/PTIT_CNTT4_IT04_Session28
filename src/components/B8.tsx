import { useEffect, useState } from "react";

export default function EX8() {
  const [result, setResult] = useState<number[]>([]);
  type Callback = (item: number, search: number, arr: number[]) => boolean;

  function myFilter(arr: number[], search: number, callback: Callback): number[] {
    const filtered: number[] = [];
    for (let i = 0; i < arr.length; i++) {
      if (callback(arr[i], search, arr)) {
        filtered.push(arr[i]);
      }
    }
    return filtered;
  }

  const checkEqual: Callback = (item, search) => item === search;

  useEffect(() => {
    const numbers: number[] = [1, 2, 2, 3,3, 4, 5, 6];

    const found1 = myFilter(numbers, 3, checkEqual);  
    const found2 = myFilter(numbers, 10, checkEqual);


    setResult(found1); 
  }, []);

  return (
    <div>
      <h3>Kết quả myFilter:</h3>
      <p>{JSON.stringify(result)}</p>
    </div>
  );
}
