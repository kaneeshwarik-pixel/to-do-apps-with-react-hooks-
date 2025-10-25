import React, { useState, useEffect } from 'react';
import './App.css';

function Task({ task, onToggleComplete, onDelete, onEdit }) {
  return (
    <div className={`task ${task.completed ? 'completed' : ''} priority-${task.priority}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggleComplete(task._id)}
      />
      <input
        className="task-text"
        value={task.text}
        onChange={(e) => onEdit(task._id, e.target.value)}
      />
      <button onClick={() => onDelete(task._id)}>Delete</button>
    </div>
  );
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [newText, setNewText] = useState('');
  const [newPriority, setNewPriority] = useState('low');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/tasks');
      const data = await res.json();
      setTasks(data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const addTask = async () => {
    if (!newText.trimv()) return;
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: newText, priority: newPriority }),
      });
      const newTask = await res.json();
      setTasks([newTask, ...tasks]);
      setNewText('');
      setNewPriority('low');
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const toggleComplete = async (id) => {
    const task = tasks.find(t => t._id === id);
    if (!task) return;
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !task.completed }),
      });
      const updatedTask = await res.json();
      setTasks(tasks.map(t => t._id === id ? updatedTask : t));
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const deleteTask = async (id) => {
    setLoading(true);
    try {
      await fetch(`http://localhost:5000/api/tasks/${id}`, { method: 'DELETE' });
      setTasks(tasks.filter(t => t._id !== id));
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const editTask = async (id, text) => {
    setTasks(tasks.map(t => t._id === id ? { ...t, text } : t));
    try {
      await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
    } catch (error) {
      console.error(error);
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const clearCompleted = () => {
    tasks.filter(t => t.completed).forEach(t => deleteTask(t._id));
  };

  return (
    <div className="app">
      <h1>To-Do List</h1>
      <div className="new-task">
        <input
          type="text"
          placeholder="Add new task"
          value={newText}
          onChange={e => setNewText(e.target.value)}
          disabled={loading}
        />
        <select
          value={newPriority}
          onChange={e => setNewPriority(e.target.value)}
          disabled={loading}
        >
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>
        <button onClick={addTask} disabled={loading || !newText.trim()}>
          Add
        </button>
      </div>

      <div className="filters">
        <button onClick={() => setFilter('all')} disabled={loading}>All</button>
        <button onClick={() => setFilter('active')} disabled={loading}>Active</button>
        <button onClick={() => setFilter('completed')} disabled={loading}>Completed</button>
      </div>

      {loading && <p>Loading...</p>}

      <div className="task-list">
        {filteredTasks.length === 0 && <p>No tasks available</p>}
        {filteredTasks.map(task => (
          <Task
            key={task._id}
            task={task}
            onToggleComplete={toggleComplete}
            onDelete={deleteTask}
            onEdit={editTask}
          />
        ))}
      </div>

      <button onClick={clearCompleted} disabled={loading}>
        Clear Completed
      </button>
    </div>
  );
}

export default App;
