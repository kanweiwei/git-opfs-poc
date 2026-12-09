import { describe, expect, it } from 'vitest'
import { filterTodos } from './filterTodos'
import type { Todo } from '../types'

const make = (id: string, completed: boolean): Todo => ({
  id,
  title: `task ${id}`,
  completed,
  createdAt: 0,
})

const todos = [make('a', false), make('b', true), make('c', false)]

describe('filterTodos', () => {
  it('returns every todo for "all"', () => {
    expect(filterTodos(todos, 'all')).toHaveLength(3)
  })

  it('returns only unfinished todos for "active"', () => {
    expect(filterTodos(todos, 'active').map((t) => t.id)).toEqual(['a', 'c'])
  })

  it('returns only finished todos for "completed"', () => {
    expect(filterTodos(todos, 'completed').map((t) => t.id)).toEqual(['b'])
  })

  it('does not mutate the input array', () => {
    const snapshot = [...todos]
    filterTodos(todos, 'active')
    expect(todos).toEqual(snapshot)
  })
})
