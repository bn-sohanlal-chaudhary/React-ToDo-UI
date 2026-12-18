import { useState } from 'react'

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(task.text)

  function saveEdit(event) {
    event.preventDefault()
    const updatedText = editText.trim()

    if (!updatedText) return

    onEdit(task.id, updatedText)
    setIsEditing(false)
  }

  function cancelEdit() {
    setEditText(task.text)
    setIsEditing(false)
  }

  return (
    <li className={`task${task.completed ? ' task--completed' : ''}`}>
      {isEditing ? (
        <form className="edit-form" onSubmit={saveEdit}>
          <label className="visually-hidden" htmlFor={`edit-${task.id}`}>
            Edit task
          </label>
          <input
            autoFocus
            id={`edit-${task.id}`}
            onChange={(event) => setEditText(event.target.value)}
            value={editText}
          />
          <div className="task-actions">
            <button className="button button--primary" disabled={!editText.trim()} type="submit">
              Save
            </button>
            <button className="button button--quiet" onClick={cancelEdit} type="button">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <label className="task-content">
            <input
              aria-label={`Mark ${task.text} as ${task.completed ? 'pending' : 'completed'}`}
              checked={task.completed}
              onChange={() => onToggle(task.id)}
              type="checkbox"
            />
            <span className="task-text">{task.text}</span>
          </label>
          <div className="task-actions">
            <button
              aria-label={`Edit ${task.text}`}
              className="button button--quiet"
              onClick={() => setIsEditing(true)}
              type="button"
            >
              Edit
            </button>
            <button
              aria-label={`Delete ${task.text}`}
              className="button button--delete"
              onClick={() => onDelete(task.id)}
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

export default function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')

  function addTask(event) {
    event.preventDefault()
    const text = newTask.trim()

    if (!text) return

    setTasks((currentTasks) => [
      ...currentTasks,
      { id: crypto.randomUUID(), text, completed: false },
    ])
    setNewTask('')
  }

  function toggleTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function editTask(id, text) {
    setTasks((currentTasks) =>
      currentTasks.map((task) => (task.id === id ? { ...task, text } : task)),
    )
  }

  function deleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
  }

  const remainingTasks = tasks.filter((task) => !task.completed).length

  return (
    <main className="page">
      <section aria-labelledby="page-title" className="todo-card">
        <header className="page-header">
          <p className="eyebrow">MAKE TODAY COUNT</p>
          <h1 id="page-title">Daily To-do</h1>
          <p className="subtitle">A little progress adds up. What needs doing?</p>
        </header>

        <form className="add-form" onSubmit={addTask}>
          <label className="visually-hidden" htmlFor="new-task">
            New task
          </label>
          <input
            autoComplete="off"
            id="new-task"
            onChange={(event) => setNewTask(event.target.value)}
            placeholder="e.g. Plan the week"
            value={newTask}
          />
          <button className="button button--primary add-button" disabled={!newTask.trim()} type="submit">
            Add task
          </button>
        </form>

        <div className="list-heading">
          <h2>Your tasks</h2>
          {tasks.length > 0 && (
            <span className="task-count" aria-live="polite">
              {remainingTasks} {remainingTasks === 1 ? 'task' : 'tasks'} remaining
            </span>
          )}
        </div>

        {tasks.length === 0 ? (
          <div className="empty-state">
            <span aria-hidden="true" className="empty-icon">✦</span>
            <p>No tasks yet</p>
            <span>Add a task above to get started.</span>
          </div>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                onDelete={deleteTask}
                onEdit={editTask}
                onToggle={toggleTask}
                task={task}
              />
            ))}
          </ul>
        )}
      </section>
      <footer className="page-footer">One thing at a time.</footer>
    </main>
  )
}
