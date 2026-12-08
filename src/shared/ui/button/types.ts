import type { ReactNode } from 'react'

/** Свойства компонента. */
export interface ButtonProps {
  /** Содержимое кнопки. */
  children: ReactNode
  /** Поведение кнопки в форме. */
  type?: 'button' | 'submit'
  /** Выделяет основное действие. */
  primary?: boolean
  /** Обработчик нажатия. */
  onClick?: () => void
}
