import { useState } from "react";
import "./App.css";

function App() {
  // 🔹 State to store input value
  const [task, setTask] = useState("");

  // 🔹 State to store list of todos
  const [todos, setTodos] = useState([]);

  // 🔹 Add new task
  const addTask = () => {
    if (task.trim() === "") return;

    setTodos([...todos, task]);
    setTask(""); // clear input
  };

  // 🔹 Delete task
  const deleteTask = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div className="app">
      <h1>Todo App</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            <span>{todo}</span>
            <button onClick={() => deleteTask(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
