// README-RULE: TodoInput
import { useState } from 'react'
import './TodoInput.css'

function TodoInput({ onAddTask }) {
  const [taskName, setTaskName] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (onAddTask(taskName)) setTaskName('')
  }

  function handleChange(event) {
    setTaskName(event.target.value)
  }

  return (
    <form className="todo-input-form" onSubmit={handleSubmit}>
      <label className="todo-input-label" htmlFor="new-task">
        New task
      </label>
      <div className="todo-input-row">
        <input
          className="todo-text-input"
          id="new-task"
          name="task"
          onChange={handleChange}
          placeholder="What needs to be done?"
          required
          type="text"
          value={taskName}
        />
        <button className="todo-button todo-button-primary" type="submit">
          Add
        </button>
      </div>
    </form>
  )
}

export default TodoInput
