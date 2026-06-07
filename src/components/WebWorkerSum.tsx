import { useCallback, useState, useRef, useEffect } from "react";

function WebWorkerSum() {
  const [sum, setSum] = useState(0);
  const [progress, setProgress] = useState<number | null>(null);
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    return () => {
      workerRef.current?.terminate();
      workerRef.current = null;
    };
  }, []);

  const handleSum = useCallback(() => {
    if (!workerRef.current) {
      workerRef.current = new Worker(
        new URL("../workers/sum.worker.ts", import.meta.url),
        {
          type: "module",
        },
      );

      workerRef.current.onmessage = (e) => {
        const data = e.data;
        if (data.type === "progress") {
          setProgress(data.i);
        } else if (data.type === "result") {
          setSum(data.result);
          setProgress(null);
          // terminate worker after finishing
          workerRef.current?.terminate();
          workerRef.current = null;
        }
      };
    }

    const n = 10_000_000_000;
    workerRef.current.postMessage({ n });
  }, []);

  return (
    <>
      <h1>SUM result is : {sum}</h1>
      {progress !== null && <div>Progress: {progress.toLocaleString()}</div>}
      <button
        style={{ cursor: "pointer", width: 80, height: 80, marginRight: 30 }}
        onClick={handleSum}
      >
        Try SUM
      </button>
      <button
        onClick={() => {
          console.log("Click me!");
        }}
        style={{ cursor: "pointer", width: 80, height: 80 }}
      >
        Click me!
      </button>
    </>
  );
}

export default WebWorkerSum;
