import type { Todo } from '../types'
import { createId } from '../lib/id'
import { loadTodos, saveTodos } from '../lib/storage'

type Listener = (todos: Todo[]) => void

export function createTodoStore(initial: Todo[] = loadTodos()) {
  let todos: Todo[] = initial
  const listeners = new Set<Listener>()

  const emit = () => {
    saveTodos(todos)
    for (const listener of listeners) listener(todos)
  }

  return {
    /** Stable reference until the next mutation — required by useSyncExternalStore. */
    getSnapshot: (): Todo[] => todos,

    subscribe(listener: Listener): () => void {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },

    add(title: string): void {
      const trimmed = title.trim()
      if (!trimmed) return
      todos = [
        ...todos,
        { id: createId(), title: trimmed, completed: false, createdAt: Date.now() },
      ]
      emit()
    },

    toggle(id: string): void {
      todos = todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
      emit()
    },

    remove(id: string): void {
      todos = todos.filter((todo) => todo.id !== id)
      emit()
    },

    clearCompleted(): void {
      todos = todos.filter((todo) => !todo.completed)
      emit()
    },
  }
}

export type TodoStore = ReturnType<typeof createTodoStore>
