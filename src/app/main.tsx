import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { ThemeProvider } from '@/shared/ui/theme-provider';

import { ErrorBoundary } from './providers/error-boundary';
import { QueryProvider } from './providers/query-provider';
import { AppRouter } from './router';
import './styles/index.css';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Missing root element');
}

createRoot(root).render(
  <StrictMode>
    <ThemeProvider>
      <ErrorBoundary>
        <QueryProvider>
          <AppRouter />
        </QueryProvider>
      </ErrorBoundary>
    </ThemeProvider>
  </StrictMode>,
);
