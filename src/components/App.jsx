// README-RULE: App
import { useState } from 'react'
import Footer from './Footer.jsx'
import Header from './Header.jsx'
import TodoInput from './TodoInput.jsx'
import TodoList from './TodoList.jsx'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [theme, setTheme] = useState('light')

  function handleAddTask(name) {
    const text = name.trim()
    if (!text) return false

    setTasks((currentTasks) => [
      ...currentTasks,
      { id: crypto.randomUUID(), text, completed: false },
    ])
    return true
  }

  function handleToggleTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function handleUpdateTask(id, text) {
    const updatedText = text.trim()
    if (!updatedText) return false

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, text: updatedText } : task,
      ),
    )
    return true
  }

  function handleDeleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
  }

  return (
    <div className="todo-app" data-theme={theme}>
      <Header theme={theme} onThemeChange={setTheme} />
      <main className="todo-main">
        <TodoInput onAddTask={handleAddTask} />
        <TodoList
          tasks={tasks}
          onToggleTask={handleToggleTask}
          onUpdateTask={handleUpdateTask}
          onDeleteTask={handleDeleteTask}
        />
      </main>
      <Footer />
    </div>
  )
}

export default App
