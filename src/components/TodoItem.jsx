// README-RULE: TodoItem
import { useState } from 'react'
import './TodoItem.css'

function TodoItem({ task, onToggleTask, onEditTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedName, setEditedName] = useState(task.name)

  function handleSave(event) {
    event.preventDefault()
    const trimmedName = editedName.trim()
    if (!trimmedName) return

    onEditTask(task.id, trimmedName)
    setIsEditing(false)
  }

  function handleStartEditing() {
    setEditedName(task.name)
    setIsEditing(true)
  }

  return (
    <li className="todo-item">
      {isEditing ? (
        <form className="todo-edit-form" onSubmit={handleSave}>
          <label className="todo-sr-only" htmlFor={`edit-${task.id}`}>
            Edit task
          </label>
          <input
            id={`edit-${task.id}`}
            className="todo-input todo-edit-input"
            value={editedName}
            onChange={(event) => setEditedName(event.target.value)}
            autoFocus
          />
          <button className="todo-button todo-button-primary" type="submit">
            Save
          </button>
        </form>
      ) : (
        <>
          <span
            className={`todo-task${task.completed ? ' todo-task-completed' : ''}`}
          >
            {task.name}
          </span>
          <div className="todo-actions">
            <button
              className="todo-button"
              type="button"
              onClick={handleStartEditing}
              aria-label={`Edit ${task.name}`}
            >
              Edit
            </button>
            <button
              className="todo-button"
              type="button"
              onClick={() => onToggleTask(task.id)}
              aria-label={`${task.completed ? 'Undo' : 'Done'} ${task.name}`}
            >
              {task.completed ? 'Undo' : 'Done'}
            </button>
            <button
              className="todo-button todo-button-danger"
              type="button"
              onClick={() => onDeleteTask(task.id)}
              aria-label={`Delete ${task.name}`}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  )
}

export default TodoItem
