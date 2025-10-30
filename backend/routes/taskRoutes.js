import express from "express";
import Task from "../models/Task.js";

const router = express.Router();


router.get("/", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});


router.post("/", async (req, res) => {
  try {
    const { title, description } = req.body;
    const newTask = new Task({ title, description });
    await newTask.save();
    res.json(newTask);
  } catch (err) {
    res.status(500).json({ msg: "Error adding task" });
  }
});

//  Delete task
router.delete("/:id", async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ msg: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Error deleting task" });
  }
});

//  Edit task
router.put("/:id", async (req, res) => {
  try {
    const updated = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ msg: "Error updating task" });
  }
});

export default router;
