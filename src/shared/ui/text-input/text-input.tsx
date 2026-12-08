import { Input } from 'antd';

import type { TextInputProps } from './types';

/**
 * Управляемое текстовое поле.
 * @param props Свойства компонента.
 */
export function TextInput({ id, label, value, onChange, inputMode, describedBy, invalid }: TextInputProps) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="font-medium">{label}</label>
      <Input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        inputMode={inputMode}
        status={invalid ? 'error' : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
      />
    </div>
  );
}
