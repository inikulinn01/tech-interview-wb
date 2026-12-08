import { Button as AntButton } from 'antd'
import type { ReactNode } from 'react'

export interface ButtonProps {
  children: ReactNode
  type?: 'button' | 'submit'
  primary?: boolean
  onClick?: () => void
}

export function Button({ children, type = 'button', primary, onClick }: ButtonProps) {
  return (
    <AntButton htmlType={type} type={primary ? 'primary' : 'default'} onClick={onClick}>
      {children}
    </AntButton>
  )
}
