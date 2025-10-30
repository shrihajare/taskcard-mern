import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const Task = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleAddTask = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/tasks/add", {
        title,
        description,
      });
      toast.success(res.data.msg);
      setTitle("");
      setDescription("");
    } catch (err) {
      toast.error("Failed to add task!");
    }
  };

  return (
    <div className="container mt-5">
      <h3>Add New Task</h3>
      <form onSubmit={handleAddTask}>
        <input
          type="text"
          placeholder="Enter title"
          className="form-control mb-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Enter description"
          className="form-control mb-3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Add Task
        </button>
      </form>
    </div>
  );
};

export default Task;
