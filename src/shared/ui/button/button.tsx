import { Button as AntButton } from 'antd'

import type { ButtonProps } from './types'

/**
 * Кнопка.
 * @param props Свойства компонента.
 */
export function Button({ children, type = 'button', primary, onClick }: ButtonProps) {
  return (
    <AntButton htmlType={type} type={primary ? 'primary' : 'default'} onClick={onClick}>
      {children}
    </AntButton>
  )
}
