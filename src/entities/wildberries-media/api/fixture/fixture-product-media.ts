import {
  FIXTURE_DELAY_MS,
  FIXTURE_TEMPORARY_ERROR_ARTICLE,
  PRODUCT_MEDIA_FIXTURES,
} from './constants'
import { MediaSourceError } from '../media-source-error'
import type { ProductMedia } from '../types'

let temporaryFailurePending = true

/**
 * Имитирует задержку источника.
 * @param signal Сигнал отмены запроса.
 */
function waitForFixture(signal: AbortSignal): Promise<void> {
  signal.throwIfAborted()

  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', abort)
      resolve()
    }, FIXTURE_DELAY_MS)

    /** Отменяет ожидание. */
    function abort() {
      clearTimeout(timer)
      reject(signal.reason)
    }

    signal.addEventListener('abort', abort, { once: true })
  })
}

/**
 * Возвращает тестовые медиа карточки.
 * @param article Артикул карточки.
 * @param signal Сигнал отмены запроса.
 */
export async function getFixtureProductMedia(article: string, signal: AbortSignal): Promise<ProductMedia> {
  await waitForFixture(signal)
  signal.throwIfAborted()

  if (article === FIXTURE_TEMPORARY_ERROR_ARTICLE && temporaryFailurePending) {
    temporaryFailurePending = false
    throw new MediaSourceError('source-unavailable')
  }

  const media = PRODUCT_MEDIA_FIXTURES.get(article)

  if (!media) {
    throw new MediaSourceError('not-found')
  }

  return media
}
