import { Button } from 'antd'
import type { ReactNode } from 'react'

export interface ActionButtonProps {
  children: ReactNode
  primary?: boolean
  disabled?: boolean
  busy?: boolean
  onClick: () => void
}

export function ActionButton({ children, primary, disabled, busy, onClick }: ActionButtonProps) {
  return (
    <Button
      type={primary ? 'primary' : 'default'}
      disabled={disabled}
      loading={busy}
      aria-busy={busy}
      onClick={onClick}
    >
      {children}
    </Button>
  )
}
