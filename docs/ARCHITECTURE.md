# Architecture

```
src/
  main.tsx              React entry point
  App.tsx               Layout + local UI state (draft text, active filter)
  types.ts              Todo / TodoFilter
  hooks/useTodos.ts     Single store instance + derived visible list
  store/todoStore.ts    Mutation API, emits to subscribers
  lib/storage.ts        localStorage read/write with shape validation
  lib/filterTodos.ts    Pure filter selector
  lib/id.ts             Collision-resistant id generator
  components/
    TodoInput.tsx       Controlled input + submit
    TodoFilters.tsx     all / active / completed switch
    TodoList.tsx        Empty state + list
    TodoItem.tsx        Single row: toggle + remove
    TodoFooter.tsx      Remaining count + clear completed
```

## Data flow

```
user action
   ↓
store mutation (add / toggle / remove / clearCompleted)
   ↓
saveTodos()  →  localStorage
   ↓
emit()  →  subscribers
   ↓
useSyncExternalStore  →  React re-render
   ↓
filterTodos(todos, filter)  →  visible list
```

The store is the single source of truth. Components never hold todo state;
they only hold ephemeral UI state (the draft string and the active filter).
