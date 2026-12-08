import { Modal } from 'antd'
import type { ReactNode } from 'react'

export interface DialogProps {
  children: ReactNode
  open: boolean
  title: string
  onClose: () => void
}

export function Dialog({ children, open, title, onClose }: DialogProps) {
  return (
    <Modal open={open} title={title} onCancel={onClose} footer={null}>
      {children}
    </Modal>
  )
}
