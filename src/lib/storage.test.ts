import { beforeEach, describe, expect, it, vi } from 'vitest'
import { loadTodos, saveTodos } from './storage'

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  it('round-trips a valid list', () => {
    const todos = [{ id: 'a', title: 'write tests', completed: false, createdAt: 1 }]
    saveTodos(todos)
    expect(loadTodos()).toEqual(todos)
  })

  it('drops entries that do not match the Todo shape', () => {
    localStorage.setItem(
      'opfs-todo:v1',
      JSON.stringify([{ id: 'ok', title: 'valid', completed: true, createdAt: 1 }, { nope: true }, 42])
    )
    expect(loadTodos()).toHaveLength(1)
  })

  it('returns an empty list for corrupt JSON', () => {
    localStorage.setItem('opfs-todo:v1', '{not json')
    expect(loadTodos()).toEqual([])
  })

  it('swallows quota errors instead of throwing', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError')
    })
    expect(() => saveTodos([])).not.toThrow()
  })
})
