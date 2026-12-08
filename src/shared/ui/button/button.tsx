import { Button as AntButton } from 'antd';

import type { ButtonProps } from './types';

/**
 * Кнопка.
 * @param props Свойства компонента.
 */
export function Button({ children, type = 'button', primary, disabled, busy, onClick }: ButtonProps) {
  return (
    <AntButton
      htmlType={type}
      type={primary ? 'primary' : 'default'}
      disabled={disabled}
      loading={busy}
      aria-busy={busy}
      onClick={onClick}
    >
      {children}
    </AntButton>
  );
}
