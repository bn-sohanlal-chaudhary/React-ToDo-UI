// README-RULE: TodoInput
import { useState } from 'react'
import './TodoInput.css'

function TodoInput({ onAddTask }) {
  const [taskName, setTaskName] = useState('')

  function handleChange(event) {
    setTaskName(event.target.value)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const title = taskName.trim()

    if (!title) {
      return
    }

    onAddTask(title)
    setTaskName('')
  }

  return (
    <form className="todo-input-form" onSubmit={handleSubmit}>
      <label className="todo-visually-hidden" htmlFor="todo-task-input">
        New task
      </label>
      <input
        id="todo-task-input"
        className="todo-input"
        type="text"
        value={taskName}
        onChange={handleChange}
        placeholder="What needs to get done?"
      />
      <button className="todo-add-button" type="submit">
        Add
      </button>
    </form>
  )
}

export default TodoInput
