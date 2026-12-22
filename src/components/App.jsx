// README-RULE: App
import { useState } from 'react'
import Footer from './Footer.jsx'
import Header from './Header.jsx'
import TodoInput from './TodoInput.jsx'
import TodoList from './TodoList.jsx'
import './App.css'

function App() {
  const [theme, setTheme] = useState('light')
  const [tasks, setTasks] = useState([])

  function handleThemeChange(nextTheme) {
    setTheme(nextTheme)
  }

  function handleAddTask(text) {
    const newTask = { id: crypto.randomUUID(), text, completed: false }
    setTasks((currentTasks) => [
      ...currentTasks,
      newTask,
    ])
  }

  function handleUpdateTask(id, text) {
    setTasks((currentTasks) =>
      currentTasks.map((task) => (task.id === id ? { ...task, text } : task)),
    )
  }

  function handleToggleTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function handleDeleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
  }

  return (
    <div className="todo-app" data-theme={theme}>
      <Header theme={theme} onThemeChange={handleThemeChange} />
      <main className="todo-main">
        <TodoInput onAddTask={handleAddTask} />
        <TodoList
          tasks={tasks}
          onUpdateTask={handleUpdateTask}
          onToggleTask={handleToggleTask}
          onDeleteTask={handleDeleteTask}
        />
      </main>
      <Footer />
    </div>
  )
}

export default App
