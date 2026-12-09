import { useState } from 'react'
import { useTodos } from './hooks/useTodos'
import { TodoInput } from './components/TodoInput'
import { TodoFilters } from './components/TodoFilters'
import { TodoList } from './components/TodoList'
import type { TodoFilter } from './types'

export default function App() {
  const [draft, setDraft] = useState('')
  const [filter, setFilter] = useState<TodoFilter>('all')
  const { visible, add, toggle, remove } = useTodos(filter)

  const handleAdd = () => {
    add(draft)
    setDraft('')
  }

  return (
    <main className="app">
      <h1 className="app__title">Todo</h1>
      <TodoInput value={draft} onChange={setDraft} onSubmit={handleAdd} />
      <TodoFilters value={filter} onChange={setFilter} />
      <TodoList todos={visible} onToggle={toggle} onRemove={remove} />
    </main>
  )
}
