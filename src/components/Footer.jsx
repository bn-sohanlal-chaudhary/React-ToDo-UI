// README-RULE: Footer
import './Footer.css'

function Footer({ remainingCount }) {
  const taskLabel = remainingCount === 1 ? 'task' : 'tasks'

  return (
    <footer className="todo-footer">
      {remainingCount} {taskLabel} remaining
    </footer>
  )
}

export default Footer
