import type { MediaSourceErrorCode } from './types';

/** Ошибка получения медиа. */
export class MediaSourceError extends Error {
  /**
   * @param code Код ошибки.
   * @param options Причина ошибки, если известна.
   */
  constructor(/** Код ошибки. */ readonly code: MediaSourceErrorCode, options?: ErrorOptions) {
    super(code, options);
    this.name = 'MediaSourceError';
  }
}
