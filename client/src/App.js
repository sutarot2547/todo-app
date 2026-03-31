import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
//สำคัญ
  const API = "http://localhost:5000/todos";

  // โหลดข้อมูล
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await axios.get(API);
    setTodos(res.data);
  };

  // เพิ่ม todo
  const addTodo = async () => {
    if (!title) return;
    await axios.post(API, { title });
    setTitle("");
    fetchTodos();
  };

  // toggle เสร็จ/ไม่เสร็จ
  const toggleTodo = async (id, completed) => {
    await axios.put(`${API}/${id}`, {
      completed: completed ? 0 : 1,
    });
    fetchTodos();
  };

  // ลบ todo
  const deleteTodo = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTodos();
  };

  return (
  <div style={{ maxWidth: 400, margin: "50px auto", fontFamily: "sans-serif" }}>
    <h1>Todo App</h1>

    <div style={{ display: "flex", gap: 10 }}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="เพิ่มงาน..."
        style={{ flex: 1, padding: 8 }}
      />
      <button onClick={addTodo}>Add</button>
    </div>

    <ul style={{ listStyle: "none", padding: 0, marginTop: 20 }}>
      {todos.map((todo) => (
        <li
          key={todo.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: 10,
            borderBottom: "1px solid #ddd",
          }}
        >
          <span
            onClick={() => toggleTodo(todo.id, todo.completed)}
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              cursor: "pointer",
            }}
          >
            {todo.title}
          </span>

          <button onClick={() => deleteTodo(todo.id)}>❌</button>
        </li>
      ))}
    </ul>
  </div>
);
}


export default App;