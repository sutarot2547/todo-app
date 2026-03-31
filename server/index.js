const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();

const app = express();

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database("./todo.db");

db.run(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    completed INTEGER
  )
`);

// 🔥 API ตัวแรก
app.get("/", (req, res) => {
  res.send("hello wold!");
});
// 🔥 ดึง todos ทั้งหมด
app.get("/todos", (req, res) => {
  db.all("SELECT * FROM todos", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// 🔥 เพิ่ม todo
app.post("/todos", (req, res) => {
  const { title } = req.body;

  db.run(
    "INSERT INTO todos (title, completed) VALUES (?, ?)",
    [title, 0],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }

      res.json({
        id: this.lastID,
        title: title,
        completed: 0,
      });
    }
  );
});

// 🔥 update todo
app.put("/todos/:id", (req, res) => {
  const { completed } = req.body;
  const { id } = req.params;

  db.run(
    "UPDATE todos SET completed = ? WHERE id = ?",
    [completed, id],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }

      res.json({ message: "updated" });
    }
  );
});

app.delete("/todos/:id", (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM todos WHERE id = ?", id, function (err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    res.json({ message: "deleted" });
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});