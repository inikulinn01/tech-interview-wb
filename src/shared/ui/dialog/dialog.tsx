import { Modal as AntModal } from 'antd';
import type { KeyboardEvent } from 'react';

import type { DialogProps } from './types';

function wrapTabFocus(event: KeyboardEvent<HTMLDivElement>) {
  if (event.key !== 'Tab' || event.defaultPrevented) {
    return;
  }

  const candidates = event.currentTarget.querySelectorAll<HTMLElement>(
    'a[href], button, input, select, textarea, [tabindex]',
  );
  const controls = Array.from(candidates).filter(
    (control) => control.tabIndex >= 0 && !control.matches(':disabled') && control.getClientRects().length > 0,
  );
  const first = controls[0];
  const last = controls.at(-1);

  // Wrap before the browser moves focus to its toolbar at the document boundary.
  if (event.shiftKey && event.target === first) {
    event.preventDefault();
    last?.focus();
  } else if (!event.shiftKey && event.target === last) {
    event.preventDefault();
    first?.focus();
  }
}

/**
 * Модальное окно.
 * @param props Свойства компонента.
 */
export function Dialog({ title, open, onClose, children, width, resetOnClose }: DialogProps) {
  return (
    <AntModal
      title={title}
      open={open}
      onCancel={onClose}
      closable={{ 'aria-label': 'Закрыть' }}
      focusable={{ trap: true, focusTriggerAfterClose: true }}
      keyboard
      destroyOnHidden={resetOnClose}
      modalRender={(content) => <div onKeyDown={wrapTabFocus}>{content}</div>}
      footer={null}
      width={width}
      centered
      classNames={{
        container: 'flex max-h-[calc(100dvh-2rem)] flex-col',
        header: 'shrink-0',
        body: 'flex min-h-0 flex-col overflow-y-auto overscroll-contain',
      }}
    >
      {children}
    </AntModal>
  );
}
