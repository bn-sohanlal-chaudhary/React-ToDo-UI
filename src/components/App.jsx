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
    setTasks((currentTasks) => [
      ...currentTasks,
      { id: crypto.randomUUID(), name, completed: false },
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
    setTasks((currentTasks) =>
      currentTasks.map((task) => (task.id === taskId ? { ...task, name } : task)),
    )
  }

  function handleDeleteTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    )
  }

  return (
    <div className="todo-app">
      <main className="todo-main">
        <Header />
        <section className="todo-card" aria-label="Daily task list">
          <TodoInput onAddTask={handleAddTask} />
          <TodoList
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
          />
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App
