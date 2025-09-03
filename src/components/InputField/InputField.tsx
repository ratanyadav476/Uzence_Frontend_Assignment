import React from 'react'
import { cx } from '@/utils/classnames'

export type InputVariant = 'filled' | 'outlined' | 'ghost'
export type InputSize = 'sm' | 'md' | 'lg'

export interface InputFieldProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'size' | 'onChange'
> {
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  label?: string
  placeholder?: string
  helperText?: string
  errorMessage?: string
  disabled?: boolean
  invalid?: boolean
  variant?: InputVariant
  size?: InputSize
  loading?: boolean
  clearable?: boolean
  passwordToggle?: boolean
  id?: string
}

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid,
  variant = 'outlined',
  size = 'md',
  loading = false,
  clearable = false,
  passwordToggle = false,
  id,
  type = 'text',
  ...rest
}) => {
  const [showPassword, setShowPassword] = React.useState(false)
  const inputId = id || React.useId()
  const isInvalid = invalid ?? Boolean(errorMessage)
  const describedById = helperText ? `${inputId}-help` : isInvalid ? `${inputId}-error` : undefined

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1 block text-sm font-medium text-gray-800 dark:text-gray-200">
          {label}
        </label>
      )}
      <div className={cx(
        'relative flex items-center',
        disabled && 'opacity-60 cursor-not-allowed'
      )}>
        <input
          id={inputId}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled || loading}
          aria-invalid={isInvalid || undefined}
          aria-describedby={describedById}
          className={cx(
            'input-base',
            variant === 'outlined' && 'input-outlined',
            variant === 'filled' && 'input-filled',
            variant === 'ghost' && 'input-ghost',
            size === 'sm' && 'input-sm',
            size === 'md' && 'input-md',
            size === 'lg' && 'input-lg',
            isInvalid && 'border-red-500 focus:ring-red-500',
            loading && 'pr-10'
          )}
          type={passwordToggle ? (showPassword ? 'text' : 'password') : type}
          {...rest}
        />
        {loading && (
          <span aria-hidden className="absolute right-3 h-5 w-5 animate-spin rounded-full border-2 border-gray-300 border-t-transparent"></span>
        )}
        {!loading && clearable && value && value.length > 0 && (
          <button
            type="button"
            onClick={() => onChange?.({ target: { value: '' } } as any)}
            className="absolute right-2 rounded-full px-2 py-1 text-xs text-gray-600 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-700"
            aria-label="Clear input"
          >
            ✕
          </button>
        )}
        {passwordToggle && type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPassword(s => !s)}
            className="absolute right-2 rounded-md px-2 py-1 text-xs text-gray-600 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-700"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        )}
      </div>
      {helperText && !isInvalid && (
        <p id={`${inputId}-help`} className="mt-1 text-xs text-gray-600 dark:text-gray-400">{helperText}</p>
      )}
      {isInvalid && (
        <p id={`${inputId}-error`} className="mt-1 text-xs text-red-600">{errorMessage || 'Invalid input'}</p>
      )}
    </div>
  )
}

export default InputField
