// README-RULE: TodoList
import React from 'react';
import TodoItem from './TodoItem.jsx';
import './TodoList.css';

function TodoList({ tasks, onToggleTask, onEditTask, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <p className="todo-empty" role="status">
        No tasks yet. Add one above!
      </p>
    );
  }

  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggleTask={onToggleTask}
          onEditTask={onEditTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </ul>
  );
}

export default TodoList;
