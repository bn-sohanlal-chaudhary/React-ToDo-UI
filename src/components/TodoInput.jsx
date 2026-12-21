// README-RULE: TodoInput
import { useState } from 'react'
import './TodoInput.css'

function TodoInput({ onAddTask }) {
  const [taskName, setTaskName] = useState('')

  function handleSubmitTask(event) {
    event.preventDefault()
    const trimmedTaskName = taskName.trim()
    if (!trimmedTaskName) return

    onAddTask(trimmedTaskName)
    setTaskName('')
  }

  function handleTaskNameChange(event) {
    setTaskName(event.target.value)
  }

  return (
    <form className="todo-input-form" onSubmit={handleSubmitTask}>
      <label className="todo-sr-only" htmlFor="new-task">
        New task
      </label>
      <input
        id="new-task"
        className="todo-input"
        type="text"
        value={taskName}
        onChange={handleTaskNameChange}
        placeholder="What needs to get done?"
        maxLength={200}
      />
      <button className="todo-btn todo-btn-primary" type="submit">
        Add
      </button>
    </form>
  )
}

export default TodoInput
