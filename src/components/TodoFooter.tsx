interface TodoFooterProps {
  remaining: number
  completed: number
  onClearCompleted: () => void
}

export function TodoFooter({ remaining, completed, onClearCompleted }: TodoFooterProps) {
  return (
    <footer className="todo-footer">
      <span className="todo-footer__count">
        {remaining} {remaining === 1 ? 'item' : 'items'} left
      </span>
      {completed > 0 && (
        <button className="todo-footer__clear" type="button" onClick={onClearCompleted}>
          Clear completed
        </button>
      )}
    </footer>
  )
}
