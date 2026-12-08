import { Result } from 'antd'
import type { ReactNode } from 'react'

interface StatusResultProps {
  status: '404'
  title: ReactNode
  action?: ReactNode
}

export function StatusResult({ status, title, action }: StatusResultProps) {
  return <Result status={status} title={title} extra={action} />
}
