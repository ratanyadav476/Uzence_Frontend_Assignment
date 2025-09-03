import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import React from 'react'
import { InputField } from './InputField'

describe('InputField', () => {
  it('renders label and placeholder', () => {
    render(<InputField label="Email" placeholder="you@example.com" />)
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument()
  })

  it('shows error message when invalid', () => {
    render(<InputField label="Name" invalid errorMessage="Required" />)
    expect(screen.getByText('Required')).toBeInTheDocument()
  })

  it('clears when clear button clicked', () => {
    const handle = vi.fn()
    render(<InputField label="X" value="abc" onChange={handle} clearable />)
    fireEvent.click(screen.getByRole('button', { name: /clear input/i }))
    expect(handle).toHaveBeenCalled()
  })
})
