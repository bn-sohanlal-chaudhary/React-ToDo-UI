// README-RULE: App
import React, { useState } from 'react';
import Footer from './Footer.jsx';
import Header from './Header.jsx';
import TodoInput from './TodoInput.jsx';
import TodoList from './TodoList.jsx';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [nextTaskId, setNextTaskId] = useState(1);

  function handleAddTask(name) {
    const trimmedName = name.trim();
    if (!trimmedName) return;

    setTasks((currentTasks) => [
      ...currentTasks,
      { id: nextTaskId, name: trimmedName, completed: false },
    ]);
    setNextTaskId((id) => id + 1);
  }

  function handleToggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function handleEditTask(taskId, name) {
    const trimmedName = name.trim();
    if (!trimmedName) return;

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, name: trimmedName } : task,
      ),
    );
  }

  function handleDeleteTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
  }

  return (
    <div className="todo-app">
      <main className="todo-card">
        <Header />
        <TodoInput onAddTask={handleAddTask} />
        <TodoList
          tasks={tasks}
          onToggleTask={handleToggleTask}
          onEditTask={handleEditTask}
          onDeleteTask={handleDeleteTask}
        />
        <Footer />
      </main>
    </div>
  );
}

export default App;
