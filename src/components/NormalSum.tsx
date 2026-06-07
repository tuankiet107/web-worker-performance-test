import { useCallback, useState } from "react";

function NormalSum() {
  const [sum, setSum] = useState(0);

  const handleSum = useCallback(() => {
    let total = 0;
    for (let i = 0; i < 10000000000; i++) {
      total += i;
    }
    setSum(total);
  }, []);

  return (
    <>
      <h1>SUM result is : {sum}</h1>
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

export default NormalSum;
