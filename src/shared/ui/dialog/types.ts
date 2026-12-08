import type { ReactNode } from 'react';

/** Свойства компонента. */
export interface DialogProps {
  /** Содержимое окна. */
  children: ReactNode;
  /** Открыто ли окно. */
  open: boolean;
  /** Заголовок окна. */
  title: string;
  /** Ширина окна в пикселях. */
  width?: number;
  /** Удаляет содержимое после закрытия. */
  resetOnClose?: boolean;
  /** Обработчик запроса на закрытие. */
  onClose: () => void;
}
