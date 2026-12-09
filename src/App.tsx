import { useState, useSyncExternalStore } from 'react'
import { createTodoStore } from './store/todoStore'
import { TodoInput } from './components/TodoInput'
import { TodoList } from './components/TodoList'

const store = createTodoStore()

export default function App() {
  const todos = useSyncExternalStore(store.subscribe, store.getSnapshot)
  const [draft, setDraft] = useState('')

  const handleAdd = () => {
    store.add(draft)
    setDraft('')
  }

  return (
    <main className="app">
      <h1 className="app__title">Todo</h1>
      <TodoInput value={draft} onChange={setDraft} onSubmit={handleAdd} />
      <TodoList todos={todos} onToggle={store.toggle} onRemove={store.remove} />
    </main>
  )
}
