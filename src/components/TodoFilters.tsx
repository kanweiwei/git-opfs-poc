import type { TodoFilter } from '../types'

const FILTERS: TodoFilter[] = ['all', 'active', 'completed']

interface TodoFiltersProps {
  value: TodoFilter
  onChange: (filter: TodoFilter) => void
}

export function TodoFilters({ value, onChange }: TodoFiltersProps) {
  return (
    <div className="todo-filters" role="group" aria-label="Filter todos">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          type="button"
          className={`todo-filters__button${filter === value ? ' todo-filters__button--active' : ''}`}
          aria-pressed={filter === value}
          onClick={() => onChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  )
}
