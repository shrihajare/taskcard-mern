import API from "./axios";

export const getTasks = async () => {
  return await API.get("/tasks");
};

export const addTask = async (taskData) => {
  return await API.post("/tasks", taskData);
};

export const updateTask = async (id, updatedData) => {
  return await API.put(`/tasks/${id}`, updatedData);
};

export const deleteTask = async (id) => {
  return await API.delete(`/tasks/${id}`);
};
