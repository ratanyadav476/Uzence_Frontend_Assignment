import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import React from 'react'
import { DataTable, Column } from './DataTable'

type User = { id: number; name: string; age: number }
const columns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
]
const data: User[] = [
  { id: 1, name: 'A', age: 30 },
  { id: 2, name: 'B', age: 20 },
]

describe('DataTable', () => {
  it('renders headers', () => {
    render(<DataTable data={data} columns={columns} />)
    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('Age')).toBeInTheDocument()
  })

  it('allows sorting', () => {
    render(<DataTable data={data} columns={columns} />)
    fireEvent.click(screen.getByText('Age'))
    // After first click, ascending, so 20 should appear before 30 in DOM order
    const cells = screen.getAllByText(/20|30/).map(el => el.textContent)
    expect(cells.indexOf('20')).toBeLessThan(cells.indexOf('30'))
  })
})
