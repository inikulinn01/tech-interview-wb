import { Modal as AntModal } from 'antd'
import type { KeyboardEvent, ReactNode } from 'react'

export interface ModalProps {
  title: string
  open: boolean
  onClose: () => void
  children: ReactNode
}

function wrapTabFocus(event: KeyboardEvent<HTMLDivElement>) {
  if (event.key !== 'Tab' || event.defaultPrevented) {
    return
  }

  const candidates = event.currentTarget.querySelectorAll<HTMLElement>(
    'a[href], button, input, select, textarea, [tabindex]',
  )
  const controls = Array.from(candidates).filter(
    (control) => control.tabIndex >= 0 && !control.matches(':disabled') && control.getClientRects().length > 0,
  )
  const first = controls[0]
  const last = controls.at(-1)

  // Wrap before the browser moves focus to its toolbar at the document boundary.
  if (event.shiftKey && event.target === first) {
    event.preventDefault()
    last?.focus()
  } else if (!event.shiftKey && event.target === last) {
    event.preventDefault()
    first?.focus()
  }
}

export function Modal({ title, open, onClose, children }: ModalProps) {
  return (
    <AntModal
      title={title}
      open={open}
      onCancel={onClose}
      closable={{ 'aria-label': 'Закрыть' }}
      focusable={{ trap: true, focusTriggerAfterClose: true }}
      keyboard
      destroyOnHidden
      modalRender={(content) => <div onKeyDown={wrapTabFocus}>{content}</div>}
      footer={null}
      width={760}
    >
      {children}
    </AntModal>
  )
}
