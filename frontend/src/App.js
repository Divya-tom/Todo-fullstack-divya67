import React, { useState, useEffect } from "react";

const API = "http://127.0.0.1:8000"; // FastAPI backend URL

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // Load todos from backend
  const loadTodos = () => {
    fetch(`${API}/todos`)
      .then(res => res.json())
      .then(data => setTodos(data))
      .catch(err => console.error("Error fetching todos:", err));
  };

  useEffect(() => {
    loadTodos();
  }, []);

  // Add new todo
  const addTodo = () => {
    if (!text.trim()) return;

    fetch(`${API}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task: text })
    })
      .then(res => res.json())
      .then(newTodo => {
        // If backend does not provide id, generate one
        if (!newTodo.id) {
          newTodo.id = Date.now() + Math.random(); // unique fallback
        }
        setTodos(prev => [...prev, newTodo]);
        setText("");
      })
      .catch(err => console.error("Error adding todo:", err));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Todo App</h1>
      <div style={{ marginBottom: "10px" }}>
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Enter a task"
        />
        <button onClick={addTodo} style={{ marginLeft: "5px" }}>
          Add
        </button>
      </div>

      <ul>
        {todos.map(todo => (
          <li key={String(todo.id)} style={{ marginTop: 8 }}>
            {todo.task}
          </li>
        ))}
      </ul>
    </div>
  );
}
