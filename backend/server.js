const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require("path");
const app = express();

app.use(cors());
app.use(express.json());

// Path for tasks.json
const tasksPath = path.join(__dirname, "tasks.json");

// Read tasks
function readTasks() {
  if (!fs.existsSync(tasksPath)) {
    fs.writeFileSync(tasksPath, JSON.stringify([]));
  }
  return JSON.parse(fs.readFileSync(tasksPath));
}

// Write tasks
function writeTasks(tasks) {
  fs.writeFileSync(tasksPath, JSON.stringify(tasks, null, 2));
}

// GET tasks
app.get("/tasks", (req, res) => {
  const tasks = readTasks();
  res.json(tasks);
});

// POST task
app.post("/tasks", (req, res) => {
  const tasks = readTasks();
  const newTask = { task: req.body.task };
  tasks.push(newTask);
  writeTasks(tasks);
  res.json(newTask);
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
