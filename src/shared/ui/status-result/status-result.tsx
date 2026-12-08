import { Result } from 'antd';

import type { StatusResultProps } from './types';

/**
 * Показывает результат операции или состояние страницы.
 * @param props Свойства экрана результата.
 */
export function StatusResult({ status, title, description, action }: StatusResultProps) {
  return <Result status={status} title={title} subTitle={description} extra={action} />;
}
