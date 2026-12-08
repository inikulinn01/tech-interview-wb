import { Checkbox as AntCheckbox } from 'antd';
import type { ReactNode } from 'react';

export interface CheckboxProps {
  children: ReactNode;
  checked: boolean;
  indeterminate?: boolean;
  onChange: (checked: boolean) => void;
}

export function Checkbox({
  children,
  checked,
  indeterminate,
  onChange,
}: CheckboxProps) {
  return (
    <AntCheckbox
      checked={checked}
      indeterminate={indeterminate}
      onChange={(event) => onChange(event.target.checked)}
    >
      {children}
    </AntCheckbox>
  );
}
