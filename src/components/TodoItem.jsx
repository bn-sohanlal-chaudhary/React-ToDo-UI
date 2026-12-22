// README-RULE: TodoItem
import { useState } from 'react'
import './TodoItem.css'

function TodoItem({ task, onUpdateTask, onToggleTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(task.text)

  function handleStartEdit() {
    setEditText(task.text)
    setIsEditing(true)
  }

  function handleCancelEdit() {
    setEditText(task.text)
    setIsEditing(false)
  }

  function handleSaveEdit(event) {
    event.preventDefault()
    const updatedText = editText.trim()
    if (!updatedText) return

    onUpdateTask(task.id, updatedText)
    setIsEditing(false)
  }

  function handleEditChange(event) {
    setEditText(event.target.value)
  }

  function handleEditKeyDown(event) {
    if (event.key === 'Escape') handleCancelEdit()
  }

  function handleToggleTask() {
    onToggleTask(task.id)
  }

  function handleDeleteTask() {
    onDeleteTask(task.id)
  }

  return (
    <li className="todo-item">
      {isEditing ? (
        <form className="todo-edit-form" onSubmit={handleSaveEdit}>
          <input
            className="todo-edit-input"
            type="text"
            aria-label="Edit task"
            value={editText}
            onChange={handleEditChange}
            onKeyDown={handleEditKeyDown}
          />
          <div className="todo-actions">
            <button className="todo-action-btn" type="submit">
              Save
            </button>
          </div>
        </form>
      ) : (
        <>
          <span className={`todo-task-text${task.completed ? ' todo-completed' : ''}`}>
            {task.text}
          </span>
          <div className="todo-actions">
            <button className="todo-action-btn" type="button" onClick={handleStartEdit}>
              Edit
            </button>
            <button
              className="todo-action-btn"
              type="button"
              onClick={handleToggleTask}
            >
              {task.completed ? 'Undo' : 'Done'}
            </button>
            <button
              className="todo-action-btn"
              type="button"
              onClick={handleDeleteTask}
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
