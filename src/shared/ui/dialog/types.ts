import type { ReactNode } from 'react'

/** Свойства компонента. */
export interface DialogProps {
  /** Содержимое окна. */
  children: ReactNode
  /** Открыто ли окно. */
  open: boolean
  /** Заголовок окна. */
  title: string
  /** Обработчик запроса на закрытие. */
  onClose: () => void
}
