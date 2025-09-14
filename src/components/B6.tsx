import { useEffect, useState, useRef } from "react";
export default function EX6() {
  const [logs, setLogs] = useState<string[]>([]);
  const hasRun = useRef(false); 
  type Callback = () => void;
  function task1(callback: Callback): void {
    setTimeout(() => {
      setLogs((prev) => [...prev, "Task 1 được thực thi"]);
      callback();
    }, 1000);
  }
  function task2(callback: Callback): void {
    setTimeout(() => {
      setLogs((prev) => [...prev, "Task 2 được thực thi"]);
      callback();
    }, 1500);
  }
  function task3(callback: Callback): void {
    setTimeout(() => {
      setLogs((prev) => [...prev, "Task 3 được thực thi! Hoàn thành"]);
      callback();
    }, 2000);
  }
  useEffect(() => {
    if (hasRun.current) return; 
    hasRun.current = true;
    task1(() => {
      task2(() => {
        task3(() => {
          console.log("Tất cả task đã chạy xong!");
        });
      });
    });
  }, []);

  return (
    <div>
      <h3>Kết quả thực thi tuần tự:</h3>
      {logs.map((log, index) => (
        <p key={index}>{log}</p>
      ))}
    </div>
  );
}
