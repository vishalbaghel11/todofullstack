import { useEffect, useState } from "react";
import { getTodos, addTodo, deleteTodo, updateTodo } from "./api";
import {BASE_URL} from "./config/config"
import axios from "axios";

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // 🔹 Fetch all todos
  const loadTodos = async () => {
    try {
      // const res = await getTodos();
      const res = await axios.get(`${BASE_URL}/api/todos`);
      console.log(res);
      setTodos(res.data);
    } catch (err) {
      console.error("Error fetching todos:", err.message);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  // ➕ Add new todo
  const handleAdd = async () => {
    if (!text.trim()) return;
    const res = await axios.post(`${BASE_URL}/api/todos`, {
        task: text
    })
    setTodos([...todos, res.data]);
    setText("");
  };

  // ❌ Delete
  // ye tu kr lena ok,  ok likhne naa hota h krna pdta h aur debug krna sikh lawde gandu byy byybyee😘😘😍😘💕💋👄👄💋😁😁
  const handleDelete = async (id) => {
    await axios.delete(`${BASE_URL}/api/todos`, {
        task: text
    })
    await deleteTodo(id);
    setTodos(todos.filter((t) => t._id !== id));
  };

  // ✅ Toggle completed
  const handleToggle = async (id, completed) => {
    const res = await updateTodo(id, { completed: !completed });
    setTodos(todos.map((t) => (t._id === id ? res.data : t)));
  };

  // ✏️ Edit todo
  const handleEdit = async (id, oldText) => {
    const newText = prompt("Edit task:", oldText);
    if (!newText || newText === oldText) return;
    const res = await updateTodo(id, { text: newText });
    setTodos(todos.map((t) => (t._id === id ? res.data : t)));
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "50px auto",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}
    >
      <h1>📝 To-Do List</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          style={{ padding: "10px", width: "70%" }}
          placeholder="Type a task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          style={{ padding: "10px", marginLeft: "10px" }}
          onClick={handleAdd}
        >
          Add
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo) => (
          <li
            key={todo._id}
            style={{
              marginBottom: "10px",
              background: "#f8f8f8",
              padding: "10px",
              borderRadius: "8px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              onClick={() => handleToggle(todo._id, todo.completed)}
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
                flex: 1,
                textAlign: "left",
              }}
            >
              {todo.task}
            </span>

            <button onClick={() => handleEdit(todo._id, todo.text)}>✏️</button>
            <button onClick={() => handleDelete(todo._id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
