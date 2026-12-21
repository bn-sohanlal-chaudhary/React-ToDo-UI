// README-RULE: TodoItem
import React, { useState } from 'react';
import './TodoItem.css';

function TodoItem({ task, onToggleTask, onEditTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(task.name);

  function handleEditChange(event) {
    setEditedName(event.target.value);
  }

  function handleSave(event) {
    event.preventDefault();
    const trimmedName = editedName.trim();
    if (!trimmedName) return;

    onEditTask(task.id, trimmedName);
    setEditedName(trimmedName);
    setIsEditing(false);
  }

  function handleEdit() {
    setEditedName(task.name);
    setIsEditing(true);
  }

  function handleDelete() {
    onDeleteTask(task.id);
  }

  function handleToggle() {
    onToggleTask(task.id);
  }

  return (
    <li className={`todo-item${task.completed ? ' todo-item-completed' : ''}`}>
      {isEditing ? (
        <form className="todo-edit-form" onSubmit={handleSave}>
          <label className="todo-visually-hidden" htmlFor={`edit-task-${task.id}`}>
            Edit task
          </label>
          <input
            className="todo-edit-input"
            id={`edit-task-${task.id}`}
            value={editedName}
            onChange={handleEditChange}
            autoFocus
          />
          <button className="todo-btn todo-btn-small todo-btn-primary" type="submit">
            Save
          </button>
        </form>
      ) : (
        <>
          <span className="todo-task-name">{task.name}</span>
          <div className="todo-actions">
            <button
              className="todo-btn todo-btn-small todo-btn-quiet"
              type="button"
              onClick={handleToggle}
              aria-label={`${task.completed ? 'Undo' : 'Done'} ${task.name}`}
            >
              {task.completed ? 'Undo' : 'Done'}
            </button>
            <button
              className="todo-btn todo-btn-small todo-btn-quiet"
              type="button"
              onClick={handleEdit}
              aria-label={`Edit ${task.name}`}
            >
              Edit
            </button>
            <button
              className="todo-btn todo-btn-small todo-btn-delete"
              type="button"
              onClick={handleDelete}
              aria-label={`Delete ${task.name}`}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TodoItem;
