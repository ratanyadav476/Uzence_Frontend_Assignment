import type { Meta, StoryObj } from '@storybook/react'
import React, { useState } from 'react'
import { InputField, InputFieldProps } from './InputField'

const meta: Meta<InputFieldProps> = {
  title: 'Components/InputField',
  component: InputField,
  parameters: { layout: 'centered' },
  argTypes: {
    onChange: { action: 'changed' },
  }
}

export default meta
type Story = StoryObj<InputFieldProps>

export const Basic: Story = {
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
    helperText: 'We will never share your email.',
  },
}

export const Variants: Story = {
  render: (args) => (
    <div className="space-y-4 w-96">
      <InputField {...args} label="Outlined" variant="outlined" placeholder="Outlined" />
      <InputField {...args} label="Filled" variant="filled" placeholder="Filled" />
      <InputField {...args} label="Ghost" variant="ghost" placeholder="Ghost" />
    </div>
  )
}

export const Sizes: Story = {
  render: (args) => (
    <div className="space-y-4 w-96">
      <InputField {...args} label="Small" size="sm" placeholder="Small" />
      <InputField {...args} label="Medium" size="md" placeholder="Medium" />
      <InputField {...args} label="Large" size="lg" placeholder="Large" />
    </div>
  )
}

export const States: Story = {
  render: (args) => (
    <div className="space-y-4 w-96">
      <InputField {...args} label="Disabled" disabled placeholder="Disabled" />
      <InputField {...args} label="Invalid" invalid errorMessage="This field is required" placeholder="Invalid" />
      <InputField {...args} label="Loading" loading placeholder="Loading" />
    </div>
  )
}

export const WithExtras: Story = {
  render: () => {
    const [value, setValue] = useState('secret')
    return (
      <div className="space-y-4 w-96">
        <InputField
          label="Clearable"
          value={value}
          onChange={(e) => setValue((e.target as HTMLInputElement).value)}
          clearable
          helperText="Click ✕ to clear"
        />
        <InputField
          label="Password"
          placeholder="Enter password"
          type="password"
          passwordToggle
        />
      </div>
    )
  }
}
