import React from "react";

const TaskCard = ({ task, toggleComplete, deleteTask }) => {
  return (
    <div className="card my-2 p-2 d-flex flex-row justify-content-between align-items-center">
      <div>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
          className="me-2"
        />
        <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
          {task.text}
        </span>
      </div>
      <button className="btn btn-sm btn-outline-danger" onClick={() => deleteTask(task.id)}>
        Delete
      </button>
    </div>
  );
};

export default TaskCard;
