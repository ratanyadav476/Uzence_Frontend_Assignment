import React from 'react'
import { cx } from '@/utils/classnames'

export interface Column<T> {
  key: string
  title: string
  dataIndex: keyof T
  sortable?: boolean
}

export interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  loading?: boolean
  selectable?: boolean
  onRowSelect?: (selectedRows: T[]) => void
  emptyText?: string
}

type SortState<T> = { key: keyof T | null, order: 'asc' | 'desc' | null }

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
  emptyText = 'No data'
}: DataTableProps<T>) {
  const [sort, setSort] = React.useState<SortState<T>>({ key: null, order: null })
  const [selected, setSelected] = React.useState<Set<number>>(new Set())

  const sorted = React.useMemo(() => {
    if (!sort.key || !sort.order) return data
    const copy = [...data]
    copy.sort((a, b) => {
      const av = a[sort.key as string]
      const bv = b[sort.key as string]
      if (av == null && bv == null) return 0
      if (av == null) return -1
      if (bv == null) return 1
      if (typeof av === 'number' && typeof bv === 'number') {
        return sort.order === 'asc' ? av - bv : bv - av
      }
      return sort.order === 'asc'
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av))
    })
    return copy
  }, [data, sort])

  const toggleAll = (checked: boolean) => {
    const next = new Set<number>()
    if (checked) sorted.forEach((_, idx) => next.add(idx))
    setSelected(next)
    onRowSelect?.(Array.from(next).map(i => sorted[i]))
  }

  const toggleRow = (idx: number) => {
    const next = new Set(selected)
    if (next.has(idx)) {
      next.delete(idx)
    } else {
      next.add(idx)
    }

    setSelected(next)
    onRowSelect?.(Array.from(next).map(i => sorted[i]))
  }

  const setSortKey = (c: Column<T>) => {
    if (!c.sortable) return
    setSelected(new Set()) // reset selection on new sort for simplicity
    setSort(prev => {
      const key = c.dataIndex as keyof T
      if (prev.key !== key) return { key, order: 'asc' }
      if (prev.order === 'asc') return { key, order: 'desc' }
      return { key: null, order: null }
    })
  }

  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-800">
          <tr>
            {selectable && (
              <th className="px-4 py-3">
                <input
                  aria-label="Select all rows"
                  type="checkbox"
                  checked={selected.size > 0 && selected.size === sorted.length}
                  onChange={(e) => toggleAll(e.target.checked)}
                />
              </th>
            )}
            {columns.map(c => (
              <th key={c.key} scope="col"
                className={cx("px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200", c.sortable && "cursor-pointer select-none")}
                onClick={() => setSortKey(c)}
              >
                <span className="inline-flex items-center gap-1">
                  {c.title}
                  {c.sortable && (
                    <span aria-hidden className="text-xs">
                      {sort.key === c.dataIndex ? (sort.order === 'asc' ? '▲' : sort.order === 'desc' ? '▼' : '⋯') : '↕'}
                    </span>
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-gray-800 bg-white dark:bg-gray-900">
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="animate-pulse">
                {selectable && <td className="px-4 py-3"><div className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded"></div></td>}
                {columns.map(col => (
                  <td key={String(col.key)} className="px-4 py-3">
                    <div className="h-4 w-32 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded"></div>
                  </td>
                ))}
              </tr>
            ))
          ) : sorted.length === 0 ? (
            <tr>
              <td className="px-4 py-6 text-center text-sm text-gray-500 dark:text-gray-400" colSpan={columns.length + (selectable ? 1 : 0)}>
                {emptyText}
              </td>
            </tr>
          ) : (
            sorted.map((row, idx) => (
              <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-gray-800/60">
                {selectable && (
                  <td className="px-4 py-3">
                    <input
                      aria-label={`Select row ${idx + 1}`}
                      type="checkbox"
                      checked={selected.has(idx)}
                      onChange={() => toggleRow(idx)}
                    />
                  </td>
                )}
                {columns.map(col => (
                  <td key={String(col.key)} className="px-4 py-3 text-sm text-gray-800 dark:text-gray-200">
                    {String(row[col.dataIndex])}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default DataTable
