import React from "react";

function TaskItem({ task, onDelete }) {
  return (
    <li>
      <span>{task.text}</span>
      <button type="button" onClick={() => onDelete(task.id)}>
        Удалить
      </button>
    </li>
  );
}

export default TaskItem;
