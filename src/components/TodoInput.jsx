// README-RULE: TodoInput
import React, { useState } from 'react';
import './TodoInput.css';

function TodoInput({ onAddTask }) {
  const [taskName, setTaskName] = useState('');

  function handleInputChange(event) {
    setTaskName(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = taskName.trim();
    if (!trimmedName) return;

    onAddTask(trimmedName);
    setTaskName('');
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label className="todo-input-label" htmlFor="new-task">
        Add a task
      </label>
      <div className="todo-input-row">
        <input
          className="todo-input"
          id="new-task"
          type="text"
          value={taskName}
          onChange={handleInputChange}
          placeholder="What needs to get done?"
          autoComplete="off"
        />
        <button className="todo-btn todo-btn-primary" type="submit">
          Add
        </button>
      </div>
    </form>
  );
}

export default TodoInput;
