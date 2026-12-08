import { Input } from 'antd'

export interface TextInputProps {
  id: string
  value: string
  onChange: (value: string) => void
  inputMode?: 'numeric'
  describedBy?: string
  invalid?: boolean
}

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
