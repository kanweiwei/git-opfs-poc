import { useMemo, useSyncExternalStore } from 'react'
import { createTodoStore } from '../store/todoStore'
import { filterTodos } from '../lib/filterTodos'
import type { TodoFilter } from '../types'

// One store per module instance — the app is a single-page todo list, so a
// second store would only ever diverge from the first.
const store = createTodoStore()

export function useTodos(filter: TodoFilter) {
  const todos = useSyncExternalStore(store.subscribe, store.getSnapshot)
  const visible = useMemo(() => filterTodos(todos, filter), [todos, filter])

  return {
    todos,
    visible,
    add: store.add,
    toggle: store.toggle,
    remove: store.remove,
    clearCompleted: store.clearCompleted,
  }
}
