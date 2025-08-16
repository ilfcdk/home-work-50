import React from "react";

type Props = {
  onClick: () => void;
};

const ChildButton: React.FC<Props> = ({ onClick }) => {
  console.log("Ререндер кнопки");
  return (
    <button
      onClick={onClick}
      style={{ marginTop: "10px", padding: "5px 15px" }}
    >
      <em>Збільшити лічильник</em>
    </button>
  );
};

export default React.memo(ChildButton);