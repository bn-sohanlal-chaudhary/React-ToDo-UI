// README-RULE: TodoList
import TodoItem from './TodoItem.jsx'
import './TodoList.css'

function TodoList({ tasks, onUpdateTask, onToggleTask, onDeleteTask }) {
  if (tasks.length === 0) {
    return <p className="todo-empty">No tasks yet. Add one above!</p>
  }

  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onUpdateTask={onUpdateTask}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </ul>
  )
}

export default TodoList
