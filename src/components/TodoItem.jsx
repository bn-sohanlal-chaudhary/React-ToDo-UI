// README-RULE: TodoItem
import { useState } from 'react'
import './TodoItem.css'

function TodoItem({ task, onToggleTask, onUpdateTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(task.text)

  function handleEdit(event) {
    event.preventDefault()
    if (onUpdateTask(task.id, draft)) setIsEditing(false)
  }

  function handleDraftChange(event) {
    setDraft(event.target.value)
  }

  function handleCancelEdit(event) {
    if (event.key === 'Escape') {
      setDraft(task.text)
      setIsEditing(false)
    } else if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      onUpdateTask(task.id, draft)
      if (draft.trim()) setIsEditing(false)
    }
  }

  function handleStartEdit() {
    setDraft(task.text)
    setIsEditing(true)
  }

  return (
    <li className="todo-task">
      {isEditing ? (
        <form className="todo-edit-form" onSubmit={handleEdit}>
          <input
            aria-label={`Edit ${task.text}`}
            autoFocus
            className="todo-text-input todo-edit-input"
            onChange={handleDraftChange}
            onKeyDown={handleCancelEdit}
            type="text"
            value={draft}
          />
          <button className="todo-button" type="submit">
            Save
          </button>
        </form>
      ) : (
        <>
          <span
            className={`todo-task-text${task.completed ? ' todo-task-completed' : ''}`}
          >
            {task.text}
          </span>
          <div className="todo-task-actions">
            <button
              aria-label={`Mark ${task.text} as ${task.completed ? 'pending' : 'complete'}`}
              aria-pressed={task.completed}
              className="todo-button"
              onClick={() => onToggleTask(task.id)}
              type="button"
            >
              {task.completed ? 'Undo' : 'Done'}
            </button>
            <button
              aria-label={`Edit ${task.text}`}
              className="todo-button"
              onClick={handleStartEdit}
              type="button"
            >
              Edit
            </button>
            <button
              aria-label={`Delete ${task.text}`}
              className="todo-button"
              onClick={() => onDeleteTask(task.id)}
              type="button"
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
