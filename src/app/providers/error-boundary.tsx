import { Component } from 'react';
import type { PropsWithChildren } from 'react';

import { AppErrorScreen } from '../ui/app-error-screen';
import type { ErrorBoundaryState } from './types';

/** Показывает экран восстановления при сбое в дереве приложения. */
export class ErrorBoundary extends Component<PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  /** Переключает приложение на экран ошибки. */
  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  /** Отображает приложение или экран ошибки. */
  render() {
    return this.state.hasError ? <AppErrorScreen /> : this.props.children;
  }
}
