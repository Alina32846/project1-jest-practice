import React, { useState } from "react";

function TaskInput({ onAddTask }) {
  const [value, setValue] = useState("");

  const handleAdd = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onAddTask(trimmed);
    setValue("");
  };

  return (
    <div>
      <input
        aria-label="task-input"
        placeholder="Введите задачу"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="button" onClick={handleAdd}>
        Добавить
      </button>
    </div>
  );
}

export default TaskInput;
