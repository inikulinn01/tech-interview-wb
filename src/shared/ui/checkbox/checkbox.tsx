import { Checkbox as AntCheckbox } from 'antd';
import type { ReactNode } from 'react';

export interface CheckboxProps {
  children: ReactNode;
  /** Дополнительные классы области нажатия. */
  className?: string;
  /** Дополнительные классы видимой отметки. */
  iconClassName?: string;
  checked: boolean;
  indeterminate?: boolean;
  onChange: (checked: boolean) => void;
}

export function Checkbox({
  children,
  className,
  iconClassName,
  checked,
  indeterminate,
  onChange,
}: CheckboxProps) {
  return (
    <AntCheckbox
      className={className}
      classNames={{ icon: iconClassName }}
      checked={checked}
      indeterminate={indeterminate}
      onChange={(event) => onChange(event.target.checked)}
    >
      {children}
    </AntCheckbox>
  );
}
