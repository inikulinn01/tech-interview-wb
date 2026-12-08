import { Modal } from 'antd'

import type { DialogProps } from './types'

/**
 * Модальное окно.
 * @param props Свойства компонента.
 */
export function Dialog({ children, open, title, onClose }: DialogProps) {
  return (
    <Modal open={open} title={title} onCancel={onClose} footer={null}>
      {children}
    </Modal>
  )
}
