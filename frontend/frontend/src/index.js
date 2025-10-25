import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

// To-Do app main component
function App() {
  const [todos, setTodos] = useState([
    { text: "Learn React", isCompleted: false },
    { text: "Build a To-Do app", isCompleted: false }
  ]);
  const [value, setValue] = useState("");

  const addTodo = e => {
    e.preventDefault();
    if (!value.trim()) return;
    setTodos([...todos, { text: value, isCompleted: false }]);
    setValue("");
  };

  const completeTodo = index => {
    const newTodos = [...todos];
    newTodos[index].isCompleted = true;
    setTodos(newTodos);
  };

  const removeTodo = index => {
    const newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto" }}>
      <h2>To-Do List</h2>
      <form onSubmit={addTodo}>
        <input
          type="text"
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder="Add a new task"
        />
        <button type="submit">Add</button>
      </form>
      {todos.map((todo, idx) => (
        <div key={idx}
             style={{
               textDecoration: todo.isCompleted ? "line-through" : "",
               margin: "8px 0"
             }}>
          {todo.text}
          <button onClick={() => completeTodo(idx)}>Complete</button>
          <button onClick={() => removeTodo(idx)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

// Main render function
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);