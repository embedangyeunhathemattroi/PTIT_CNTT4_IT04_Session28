import { useEffect, useState } from "react";
export default function EX5() {
  const [result, setResult] = useState<string>("");
  type Callback = (value: boolean) => void;
  function checkCondition(condition: boolean, callback: Callback): void {
    setTimeout(() => {
      callback(condition); 
    }, 1000);
  }
  const display: Callback = (value: boolean) => {
    setResult(`Điều kiện trả về: ${value}`);
    console.log("Điều kiện trả về:", value);
  };
  useEffect(() => {
    checkCondition(true, display);
  }, []);
  return (
    <div>
      <h3>Kết quả:</h3>
      <p>{result}</p>
    </div>
  );
}
