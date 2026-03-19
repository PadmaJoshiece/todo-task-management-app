const express = require("express");
const mysql = require("mysql2");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// MySQL connection
const db = mysql.createConnection({
  host: "127.0.0.1",
  port: 3306,
  user: "root",
  password: "Gccpp9423c*", // add your MySQL password here if you have one
  database: "todo_app"
});

db.connect((err) => {
  if (err) {
    console.error("MySQL connection failed:", err.message);
    return;
  }
  console.log("Connected to MySQL successfully");
});

// Get all tasks
app.get("/api/tasks", (req, res) => {
  const sql = "SELECT * FROM tasks ORDER BY id DESC";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching tasks:", err.message);
      return res.status(500).json({ error: "Failed to fetch tasks" });
    }
    res.json(results);
  });
});

// Add a new task
app.post("/api/tasks", (req, res) => {
  const { text } = req.body;

  if (!text || !text.trim()) {
    return res.status(400).json({ error: "Task text is required" });
  }

  const sql = "INSERT INTO tasks (text) VALUES (?)";
  db.query(sql, [text.trim()], (err, result) => {
    if (err) {
      console.error("Error adding task:", err.message);
      return res.status(500).json({ error: "Failed to add task" });
    }

    res.status(201).json({
      id: result.insertId,
      text: text.trim()
    });
  });
});

// Delete a task
app.delete("/api/tasks/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM tasks WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting task:", err.message);
      return res.status(500).json({ error: "Failed to delete task" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});