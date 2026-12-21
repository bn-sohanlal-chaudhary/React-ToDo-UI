// README-RULE: App
import { useState } from 'react'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import TodoInput from './components/TodoInput.jsx'
import TodoList from './components/TodoList.jsx'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])

  function handleAddTask(title) {
    setTasks((currentTasks) => [
      ...currentTasks,
      { id: crypto.randomUUID(), title, completed: false },
    ])
  }

  function handleToggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function handleSaveTask(taskId, title) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, title } : task,
      ),
    )
  }

  function handleDeleteTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    )
  }

  return (
    <main className="todo-app">
      <section className="todo-card" aria-label="Daily task manager">
        <Header />
        <TodoInput onAddTask={handleAddTask} />
        <TodoList
          tasks={tasks}
          onToggleTask={handleToggleTask}
          onSaveTask={handleSaveTask}
          onDeleteTask={handleDeleteTask}
        />
        <Footer taskCount={tasks.length} />
      </section>
    </main>
  )
}

export default App
