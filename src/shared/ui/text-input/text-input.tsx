import { Input } from 'antd'

import type { TextInputProps } from './types'

/**
 * Управляемое текстовое поле.
 * @param props Свойства компонента.
 */
export function TextInput({ id, value, onChange, inputMode, describedBy, invalid }: TextInputProps) {
  return (
    <Input
      id={id}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      inputMode={inputMode}
      status={invalid ? 'error' : undefined}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
    />
  )
}
