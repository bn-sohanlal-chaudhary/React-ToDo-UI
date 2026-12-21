// README-RULE: TodoInput
import { useState } from 'react'
import './TodoInput.css'

function TodoInput({ onAddTask }) {
  const [taskName, setTaskName] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedName = taskName.trim()
    if (!trimmedName) return

    onAddTask(trimmedName)
    setTaskName('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label className="todo-sr-only" htmlFor="new-task">
        Task name
      </label>
      <input
        id="new-task"
        className="todo-input"
        type="text"
        value={taskName}
        onChange={(event) => setTaskName(event.target.value)}
        placeholder="What needs to get done?"
      />
      <button className="todo-button todo-button-primary" type="submit">
        Add
      </button>
    </form>
  )
}

export default TodoInput
