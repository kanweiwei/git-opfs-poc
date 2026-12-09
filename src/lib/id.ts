let counter = 0

/**
 * Monotonic-ish id generator. The counter keeps ids unique even when two
 * todos are created inside the same millisecond.
 */
export function createId(): string {
  counter += 1
  const random = Math.random().toString(36).slice(2, 8)
  return `todo_${Date.now().toString(36)}_${counter}_${random}`
}
