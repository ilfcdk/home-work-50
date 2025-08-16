import React, { useMemo } from "react";

type Props = {
  value: number;
};

const ExpensiveCalculation: React.FC<Props> = ({ value }) => {

  const factorial = (n: number): number => {
    console.log("Обчислення факторіала...");
    return n <= 1 ? 1 : n * factorial(n - 1);
  };


  const result = useMemo(() => factorial(value), [value]);

  return (
    <div>
      <h3> {value} = {result}</h3>
    </div>
  );
};

export default React.memo(ExpensiveCalculation);