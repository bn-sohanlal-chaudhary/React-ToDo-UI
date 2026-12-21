import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [taskName, setTaskName] = useState('')
  const [editingTaskId, setEditingTaskId] = useState(null)
  const [editingText, setEditingText] = useState('')

  const addTask = (event) => {
    event.preventDefault()
    const text = taskName.trim()

    if (!text) return

    setTasks((currentTasks) => [
      ...currentTasks,
      { id: crypto.randomUUID(), text, completed: false },
    ])
    setTaskName('')
  }

  const toggleTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const deleteTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    )
    if (editingTaskId === taskId) setEditingTaskId(null)
  }

  const startEditing = (task) => {
    setEditingTaskId(task.id)
    setEditingText(task.text)
  }

  const saveEdit = (event, taskId) => {
    event.preventDefault()
    const text = editingText.trim()

    if (!text) return

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, text } : task,
      ),
    )
    setEditingTaskId(null)
  }

  const completedCount = tasks.filter((task) => task.completed).length

  return (
    <main className="app-shell">
      <header className="page-header">
        <a className="brand" href="/" aria-label="Daylist home">
          <span className="brand-mark" aria-hidden="true">
            ✓
          </span>
          <span>daylist</span>
        </a>
        <span className="header-note">Make today count</span>
      </header>

      <section className="todo-card" aria-labelledby="page-title">
        <div className="intro">
          <p className="eyebrow">YOUR DAILY PLAN</p>
          <h1 id="page-title">A little progress, every day.</h1>
          <p className="intro-copy">
            Keep your focus on what matters, one task at a time.
          </p>
        </div>

        <form className="add-form" onSubmit={addTask}>
          <label className="visually-hidden" htmlFor="new-task">
            Add a task
          </label>
          <input
            id="new-task"
            type="text"
            value={taskName}
            onChange={(event) => setTaskName(event.target.value)}
            placeholder="What needs to get done?"
            autoComplete="off"
          />
          <button className="add-button" type="submit">
            <span aria-hidden="true">+</span>
            Add task
          </button>
        </form>

        <div className="list-heading">
          <h2>Today</h2>
          <span className="task-count" aria-live="polite">
            {tasks.length === 0
              ? 'No tasks'
              : `${completedCount} of ${tasks.length} completed`}
          </span>
        </div>

        {tasks.length === 0 ? (
          <div className="empty-state" role="status">
            <span className="empty-icon" aria-hidden="true">
              ☀
            </span>
            <p className="empty-title">Your day is wide open</p>
            <p className="empty-copy">Add a task above to get started.</p>
          </div>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li
                className={`task-item${task.completed ? ' is-completed' : ''}`}
                key={task.id}
              >
                {editingTaskId === task.id ? (
                  <form
                    className="edit-form"
                    onSubmit={(event) => saveEdit(event, task.id)}
                  >
                    <label className="visually-hidden" htmlFor={`edit-${task.id}`}>
                      Edit task
                    </label>
                    <input
                      id={`edit-${task.id}`}
                      value={editingText}
                      onChange={(event) => setEditingText(event.target.value)}
                      autoFocus
                    />
                    <div className="task-actions">
                      <button className="action-button save-button" type="submit">
                        Save
                      </button>
                      <button
                        className="action-button"
                        type="button"
                        onClick={() => setEditingTaskId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <button
                      className="completion-button"
                      type="button"
                      aria-label={`Mark "${task.text}" as ${task.completed ? 'pending' : 'complete'}`}
                      aria-pressed={task.completed}
                      onClick={() => toggleTask(task.id)}
                    >
                      {task.completed && <span aria-hidden="true">✓</span>}
                    </button>
                    <span className="task-text">{task.text}</span>
                    <div className="task-actions">
                      <button
                        className="action-button"
                        type="button"
                        onClick={() => startEditing(task)}
                        aria-label={`Edit "${task.text}"`}
                      >
                        Edit
                      </button>
                      <button
                        className="action-button delete-button"
                        type="button"
                        onClick={() => deleteTask(task.id)}
                        aria-label={`Delete "${task.text}"`}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}

        {tasks.length > 0 && (
          <p className="list-footer">
            {tasks.length - completedCount === 0
              ? 'Everything is done. Nice work!'
              : 'You’ve got this. Keep going!'}
          </p>
        )}
      </section>

      <footer className="page-footer">Small steps add up.</footer>
    </main>
  )
}

export default App
