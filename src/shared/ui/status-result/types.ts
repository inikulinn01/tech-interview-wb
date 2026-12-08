import type { ReactNode } from 'react';

/** Свойства экрана результата. */
export interface StatusResultProps {
  /** Вариант иллюстрации. */
  status: '404' | '500';
  /** Заголовок результата. */
  title: ReactNode;
  /** Пояснение к результату. */
  description?: ReactNode;
  /** Действие для пользователя. */
  action?: ReactNode;
}
