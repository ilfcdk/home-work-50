import React, { useState, useCallback } from "react";
import ExpensiveCalculation from "./components/ExpensiveCalculation";
import ChildButton from "./components/ChildButton";

const App: React.FC = () => {
  const [count, setCount] = useState(5);
  const [other, setOther] = useState(0);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Оптимізація React-додатків через мемоізацію</h2>

      <ExpensiveCalculation value={count} />
      <ChildButton onClick={increment} />

      <div style={{ marginTop: "20px" }}>
        <p>Інший стан: {other}</p>
        <button onClick={() => setOther(other + 1)}>Змінити "інший" стан</button>
      </div>
    </div>
  );
};

export default App;
