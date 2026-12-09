interface TodoInputProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
}

export function TodoInput({ value, onChange, onSubmit }: TodoInputProps) {
  return (
    <form
      className="todo-input"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
    >
      <input
        className="todo-input__field"
        value={value}
        placeholder="What needs to be done?"
        aria-label="New todo"
        onChange={(event) => onChange(event.target.value)}
      />
      <button className="todo-input__submit" type="submit" disabled={!value.trim()}>
        Add
      </button>
    </form>
  )
}
