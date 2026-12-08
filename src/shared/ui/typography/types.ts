import type { ReactNode } from 'react';

/** Свойства сообщения об ошибке. */
export interface ErrorLabelProps {
  /** Идентификатор для связи с полем. */
  id: string;
  /** Содержимое сообщения. */
  children: ReactNode;
}
