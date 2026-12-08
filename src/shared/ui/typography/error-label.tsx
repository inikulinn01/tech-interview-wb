import type { ErrorLabelProps } from './types';

/**
 * Показывает сообщение об ошибке и озвучивает его при появлении.
 * @param props Свойства сообщения.
 */
export function ErrorLabel({ id, children }: ErrorLabelProps) {
  return <p id={id} role="alert" className="text-sm text-red-700">{children}</p>;
}
