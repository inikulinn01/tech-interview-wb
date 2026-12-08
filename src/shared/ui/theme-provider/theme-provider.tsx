import { ConfigProvider } from 'antd';
import type { PropsWithChildren } from 'react';

import { BRAND_COLOR } from './constants';

/**
 * Применяет общую цветовую тему компонентов.
 * @param props Свойства провайдера.
 */
export function ThemeProvider({ children }: PropsWithChildren) {
  return (
    <ConfigProvider theme={{ token: { colorPrimary: BRAND_COLOR } }}>
      {children}
    </ConfigProvider>
  );
}
