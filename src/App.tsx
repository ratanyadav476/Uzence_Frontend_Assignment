import React, { useState } from 'react'
import { InputField } from "./components/InputField/InputField"
import { DataTable,Column } from "./components/DataTable/DataTable"


type User = { id: number; name: string; email: string; age: number }

const demoData: User[] = [
  { id: 1, name: 'Aditi', email: 'aditi@example.com', age: 23 },
  { id: 2, name: 'Bharat', email: 'bharat@example.com', age: 31 },
  { id: 3, name: 'Charu', email: 'charu@example.com', age: 27 },
  { id: 4, name: 'Deepak', email: 'deepak@example.com', age: 29 },
]

const columns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email' },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
]

export default function App() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<User[]>([])

  const filtered = demoData.filter(u =>
    u.name.toLowerCase().includes(query.toLowerCase()) ||
    u.email.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="min-h-screen p-6 md:p-10 bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100 transition-colors">
      <header className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold">Uzence Frontend Assignment</h1>
        <button
          className="rounded-xl border px-3 py-1 text-sm"
          onClick={() => {
            const root = document.documentElement
            root.classList.toggle('dark')
          }}
        >
          Toggle Theme
        </button>
      </header>

      <section className="max-w-2xl space-y-4 mb-10">
        <h2 className="text-xl font-semibold">InputField Demo</h2>
        <InputField
          label="Search users"
          placeholder="Type a name or email"
          value={query}
          onChange={(e) => setQuery((e.target as HTMLInputElement).value)}
          clearable
          helperText="Try typing 'Aditi'"
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <InputField label="Outlined" placeholder="Outlined" variant="outlined" />
          <InputField label="Filled" placeholder="Filled" variant="filled" />
          <InputField label="Ghost" placeholder="Ghost" variant="ghost" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <InputField label="Small" placeholder="Small" size="sm" />
          <InputField label="Medium" placeholder="Medium" size="md" />
          <InputField label="Large" placeholder="Large" size="lg" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <InputField label="Disabled" placeholder="Disabled" disabled />
          <InputField label="Invalid" placeholder="Invalid" invalid errorMessage="Required" />
          <InputField label="Loading" placeholder="Loading" loading />
        </div>
        <InputField label="Password" placeholder="Enter password" type="password" passwordToggle />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">DataTable Demo</h2>
        <DataTable<User>
          data={filtered}
          columns={columns}
          selectable
          onRowSelect={setSelected}
        />
        <div className="text-sm text-gray-600 dark:text-gray-400">
          Selected: {selected.map(s => s.name).join(', ') || 'None'}
        </div>
      </section>
    </div>
  )
}
