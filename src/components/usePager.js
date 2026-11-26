import { useState } from 'react'

/**
 * Splits `items` into fixed-size pages instead of letting a long list grow
 * past the viewport and force scrolling. Clamps the current page whenever
 * the item count shrinks (e.g. a player removed) so it never points past
 * the end.
 */
export function usePager(items, pageSize) {
  const [page, setPage] = useState(0)
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize))
  const clampedPage = Math.min(page, pageCount - 1)
  const start = clampedPage * pageSize

  return {
    page: clampedPage,
    pageCount,
    pageItems: items.slice(start, start + pageSize),
    goTo: (p) => setPage(Math.max(0, Math.min(pageCount - 1, p))),
    next: () => setPage((p) => Math.min(pageCount - 1, p + 1)),
    prev: () => setPage((p) => Math.max(0, p - 1)),
  }
}
