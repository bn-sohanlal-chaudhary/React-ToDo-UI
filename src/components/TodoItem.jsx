// README-RULE: TodoItem
import { useState } from 'react'
import './TodoItem.css'

function TodoItem({ task, onToggleTask, onSaveTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(task.title)

  function handleEdit() {
    setEditedTitle(task.title)
    setIsEditing(true)
  }

  function handleChange(event) {
    setEditedTitle(event.target.value)
  }

  function handleSave(event) {
    event.preventDefault()
    const title = editedTitle.trim()

    if (!title) {
      return
    }

    onSaveTask(task.id, title)
    setIsEditing(false)
  }

  function handleToggle() {
    onToggleTask(task.id)
  }

  function handleDelete() {
    onDeleteTask(task.id)
  }

  return (
    <li className={`todo-item${task.completed ? ' todo-item-completed' : ''}`}>
      {isEditing ? (
        <form className="todo-edit-form" onSubmit={handleSave}>
          <label className="todo-visually-hidden" htmlFor={`edit-${task.id}`}>
            Edit task
          </label>
          <input
            id={`edit-${task.id}`}
            className="todo-edit-input"
            type="text"
            value={editedTitle}
            onChange={handleChange}
            autoFocus
          />
          <button className="todo-action-button todo-save-button" type="submit">
            Save
          </button>
        </form>
      ) : (
        <>
          <span className="todo-item-title">{task.title}</span>
          <div className="todo-item-actions">
            <button
              className="todo-action-button"
              type="button"
              onClick={handleEdit}
              aria-label={`Edit ${task.title}`}
            >
              Edit
            </button>
            <button
              className="todo-action-button"
              type="button"
              onClick={handleDelete}
              aria-label={`Delete ${task.title}`}
            >
              Delete
            </button>
            <button
              className="todo-action-button todo-toggle-button"
              type="button"
              onClick={handleToggle}
              aria-pressed={task.completed}
            >
              {task.completed ? 'Undo' : 'Done'}
            </button>
          </div>
        </>
      )}
    </li>
  )
}

export default TodoItem
