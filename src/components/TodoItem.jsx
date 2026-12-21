// README-RULE: TodoItem
import { useState } from 'react'
import './TodoItem.css'

function TodoItem({ task, onToggleTask, onEditTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedName, setEditedName] = useState(task.name)

  function handleStartEdit() {
    setEditedName(task.name)
    setIsEditing(true)
  }

  function handleSaveTask(event) {
    event.preventDefault()
    const trimmedName = editedName.trim()
    if (!trimmedName) return

    onEditTask(task.id, trimmedName)
    setIsEditing(false)
  }

  function handleCancelEdit() {
    setEditedName(task.name)
    setIsEditing(false)
  }

  function handleEditedNameChange(event) {
    setEditedName(event.target.value)
  }

  function handleToggleTask() {
    onToggleTask(task.id)
  }

  function handleDeleteTask() {
    onDeleteTask(task.id)
  }

  return (
    <li className={`todo-item${task.completed ? ' todo-item-completed' : ''}`}>
      {isEditing ? (
        <form className="todo-edit-form" onSubmit={handleSaveTask}>
          <label className="todo-sr-only" htmlFor={`edit-task-${task.id}`}>
            Edit task
          </label>
          <input
            id={`edit-task-${task.id}`}
            className="todo-edit-input"
            value={editedName}
            onChange={handleEditedNameChange}
            maxLength={200}
            autoFocus
          />
          <button className="todo-btn todo-btn-save" type="submit">
            Save
          </button>
          <button
            className="todo-btn"
            type="button"
            onClick={handleCancelEdit}
            aria-label={`Cancel editing ${task.name}`}
          >
            Cancel
          </button>
        </form>
      ) : (
        <>
          <span className="todo-task-name">{task.name}</span>
          <div className="todo-actions">
            <button
              className="todo-btn"
              type="button"
              onClick={handleToggleTask}
              aria-pressed={task.completed}
              aria-label={`${task.completed ? 'Undo' : 'Done'}: ${task.name}`}
            >
              {task.completed ? 'Undo' : 'Done'}
            </button>
            <button
              className="todo-btn"
              type="button"
              onClick={handleStartEdit}
              aria-label={`Edit ${task.name}`}
            >
              Edit
            </button>
            <button
              className="todo-btn todo-btn-delete"
              type="button"
              onClick={handleDeleteTask}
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
