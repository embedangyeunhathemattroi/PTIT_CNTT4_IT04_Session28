import { useEffect } from "react";
export default function EX2() {
  type Callback = () => void;
  function delayedCallback(callback: Callback, delay: number): void {
    if (typeof delay !== "number" || delay < 0) {
      throw new Error("Thời gian delay phải là một số nguyên dương");
    }
    setTimeout(callback, delay);
  }
  const sayHello: Callback = () => {
    console.log("Xin chào! Callback đã chạy sau delay.");
  };
  useEffect(() => {
    delayedCallback(sayHello, 2000); 
  }, []);

  return <div><h1>kqua trong console log</h1></div>;
}
