import React, { useState } from 'react';
import './App.css'; // Optional CSS import

const App = () => {
  const [task, setTask] = useState('');      // Current input
  const [tasks, setTasks] = useState([]);    // List of tasks

  // Add a new task
  const handleAddTask = () => {
    if (task.trim() !== '') {
      setTasks([...tasks, task]);  // Add to tasks array
      setTask('');                 // Clear input field
    }
  };

  // Add task on Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleAddTask();
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '400px', margin: 'auto', fontFamily: 'Arial' }}>
      <h2 style={{ textAlign: 'center' }}>To-Do List</h2>

      <div style={{ display: 'flex', marginBottom: '1rem' }}>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter your task"
          style={{ flex: 1, padding: '0.5rem', fontSize: '1rem' }}
        />
        <button
          onClick={handleAddTask}
          style={{ padding: '0.5rem 1rem', marginLeft: '0.5rem', fontSize: '1rem', cursor: 'pointer' }}
        >
          Add
        </button>
      </div>

      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {tasks.map((t, index) => (
          <li
            key={index}
            style={{
              padding: '0.5rem',
              borderBottom: '1px solid #ccc',
              fontSize: '1rem'
            }}
          >
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;


