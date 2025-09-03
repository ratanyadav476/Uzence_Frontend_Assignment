import type { Meta, StoryObj } from '@storybook/react'
import React from 'react'
import { DataTable, DataTableProps, Column } from './DataTable'

type User = { id: number; name: string; email: string; age: number }

const columns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email' },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
]

const data: User[] = [
  { id: 1, name: 'Aditi', email: 'aditi@example.com', age: 23 },
  { id: 2, name: 'Bharat', email: 'bharat@example.com', age: 31 },
  { id: 3, name: 'Charu', email: 'charu@example.com', age: 27 },
]

const meta: Meta<DataTableProps<User>> = {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: { layout: 'fullscreen' }
}
export default meta
type Story = StoryObj<DataTableProps<User>>

export const Basic: Story = {
  args: { data, columns }
}

export const SortableAndSelectable: Story = {
  args: {
    data,
    columns,
    selectable: true
  }
}

export const Loading: Story = {
  args: {
    data: [],
    columns,
    loading: true
  }
}

export const Empty: Story = {
  args: {
    data: [],
    columns,
  }
}
