const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const protect = require("../middleware/auth");
router.post("/tasks", protect, async (req, res) => {
  const { title, description } = req.body;
  if (!title || title.trim().length < 3) {
    return res
      .status(400)
      .json({ message: "Task title must be at least 3 characters" });
  }
  if (description && description.trim().length < 5) {
    return res
      .status(400)
      .json({ message: "Description must be at least 5 characters" });
  }
  try {
    const task = await Task.create({
      title,
      description,
      user: req.user._id,
    });
    res.status(201).json({ success: true, task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/tasks", protect, async (req, res) => {
 try {
   const search = req.query.search || '';
   const query = {
     user: req.user._id,
     $or: [
       { title: { $regex: search, $options: 'i' } },
       { description: { $regex: search, $options: 'i' } }
     ]
    };

    const tasks = await Task.find(query);
    res.json({ success: true, tasks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.put("/tasks/:id", protect, async (req, res) => {
  const { title, description } = req.body;
  if (!title || title.trim().length < 3) {
    return res
      .status(400)
      .json({ message: "Task title must be at least 3 characters" });
  }
  if (description && description.trim().length < 5) {
    return res
      .status(400)
      .json({ message: "Description must be at least 5 characters" });
  }
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    if (task.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }
    task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, task });
  } catch (err) {
    console.error(err);

    res.status(500).json({ message: "Server error" });
  }
});

router.delete("/tasks/:id", protect, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    if (task.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }
    await Task.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Task removed" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
