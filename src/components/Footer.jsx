// README-RULE: Footer
import './Footer.css'

function Footer({ taskCount }) {
  return (
    <footer className="todo-footer">
      <span>{taskCount === 1 ? '1 task' : `${taskCount} tasks`}</span>
      <span>One thing at a time.</span>
    </footer>
  )
}

export default Footer
