// README-RULE: App
import { useState } from 'react'
import Footer from './Footer.jsx'
import Header from './Header.jsx'
import TodoInput from './TodoInput.jsx'
import TodoList from './TodoList.jsx'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])

  function handleAddTask(name) {
    const taskName = name.trim()
    if (!taskName) return

    setTasks((currentTasks) => [
      ...currentTasks,
      { id: crypto.randomUUID(), name: taskName, completed: false },
    ])
  }

  function handleToggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function handleEditTask(taskId, name) {
    const taskName = name.trim()
    if (!taskName) return

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, name: taskName } : task,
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
      <section className="todo-panel" aria-label="Daily task manager">
        <Header />
        <TodoInput onAddTask={handleAddTask} />
        <TodoList
          tasks={tasks}
          onToggleTask={handleToggleTask}
          onEditTask={handleEditTask}
          onDeleteTask={handleDeleteTask}
        />
        <Footer remainingCount={tasks.filter((task) => !task.completed).length} />
      </section>
    </main>
  )
}

export default App
