import { useMemo, useState, useSyncExternalStore } from 'react'
import { createTodoStore } from './store/todoStore'
import { filterTodos } from './lib/filterTodos'
import { TodoInput } from './components/TodoInput'
import { TodoFilters } from './components/TodoFilters'
import { TodoList } from './components/TodoList'
import type { TodoFilter } from './types'

const store = createTodoStore()

export default function App() {
  const todos = useSyncExternalStore(store.subscribe, store.getSnapshot)
  const [draft, setDraft] = useState('')
  const [filter, setFilter] = useState<TodoFilter>('all')

  const visible = useMemo(() => filterTodos(todos, filter), [todos, filter])

  const handleAdd = () => {
    store.add(draft)
    setDraft('')
  }

  return (
    <main className="app">
      <h1 className="app__title">Todo</h1>
      <TodoInput value={draft} onChange={setDraft} onSubmit={handleAdd} />
      <TodoFilters value={filter} onChange={setFilter} />
      <TodoList todos={visible} onToggle={store.toggle} onRemove={store.remove} />
    </main>
  )
}
