
import React, { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // Fetch tasks from backend
  useEffect(() => {
    fetch("http://localhost:5000/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.log("Backend not running yet"));
  }, []);

  // Add Task
  const addTask = async () => {
    if (!input) return;

    const res = await fetch("http://localhost:5000/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task: input }),
    });

    const newTask = await res.json();
    setTasks([...tasks, newTask]);
    setInput("");
  };

  return (
    <div style={{ fontFamily: "Arial", padding: "40px" }}>
      <h1 style={{ color: "purple" }}>CI/CD Demo Website</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          style={{
            padding: "10px",
            width: "250px",
            marginRight: "10px",
          }}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter task"
        />
        <button
          style={{
            padding: "10px 20px",
            background: "purple",
            color: "white",
            border: "none",
          }}
          onClick={addTask}
        >
          Add
        </button>
      </div>

      <h3>Tasks:</h3>
      <ul>
        {tasks.map((t, i) => (
          <li key={i}>{t.task}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
