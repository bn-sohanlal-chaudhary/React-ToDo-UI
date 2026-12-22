// README-RULE: TodoList
import TodoItem from './TodoItem.jsx'
import './TodoList.css'

function TodoList({ tasks, onToggleTask, onUpdateTask, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <p className="todo-empty-message" role="status">
        No tasks yet. Add one above!
      </p>
    )
  }

  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          onDeleteTask={onDeleteTask}
          onToggleTask={onToggleTask}
          onUpdateTask={onUpdateTask}
          task={task}
        />
      ))}
    </ul>
  )
}

export default TodoList
