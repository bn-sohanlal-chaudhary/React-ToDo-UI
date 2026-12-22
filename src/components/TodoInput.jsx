// README-RULE: TodoInput
import { useState } from 'react'
import './TodoInput.css'

function TodoInput({ onAddTask }) {
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const newTask = text.trim()
    if (!newTask) return

    onAddTask(newTask)
    setText('')
  }

  function handleChange(event) {
    setText(event.target.value)
  }

  return (
    <form className="todo-input-form" onSubmit={handleSubmit}>
      <input
        className="todo-input"
        type="text"
        aria-label="New task"
        placeholder="What needs to be done?"
        value={text}
        onChange={handleChange}
      />
      <button className="todo-btn" type="submit">
        Add
      </button>
    </form>
  )
}

export default TodoInput
