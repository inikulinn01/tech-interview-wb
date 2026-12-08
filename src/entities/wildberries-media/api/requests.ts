import { apiClient } from '@/shared/api'

import {
  HLS_HEADER,
  PHOTO_FULL_SIZE,
  PHOTO_HQ_SIZE,
  PHOTO_PART_SIZE,
  PHOTO_PREVIEW_SIZE,
  PHOTO_VOLUME_SIZE,
  VIDEO_PART_DIVISOR,
  VIDEO_QUALITIES,
  VIDEO_VOLUME_COUNT,
} from '../lib/constants'
import {
  FIXTURE_DELAY_MS,
  FIXTURE_TEMPORARY_ERROR_ARTICLE,
  PRODUCT_MEDIA_FIXTURES,
} from '../lib/fixture-constants'
import { normalizeArticle } from '../lib/normalize-article'
import { asRecord, getBasketHost, getOriginRoutes, rethrowMediaError } from '../lib/wildberries-cdn'
import { MediaSourceError } from '../model/media-source-error'
import type { ProductMedia, ProductVideoSource } from '../model/types'

/**
 * Загружает метаданные карточки из CDN.
 * @param article Артикул Wildberries.
 * @param signal Сигнал отмены запроса.
 */
async function getCard(article: string, signal?: AbortSignal) {
  const normalizedArticle = normalizeArticle(article)
  if (normalizedArticle === undefined) {
    throw new MediaSourceError('not-found')
  }

  const id = Number(normalizedArticle)
  const origin = await getOriginRoutes(signal)
  const volume = Math.floor(id / PHOTO_VOLUME_SIZE)
  const part = Math.floor(id / PHOTO_PART_SIZE)
  const host = getBasketHost(origin, 'mediabasket_route_map', volume)
  if (!host) {
    throw new MediaSourceError('not-found')
  }

  const baseUrl = `https://${host}/vol${volume}/part${part}/${id}`
  const response = await apiClient.request(`${baseUrl}/info/ru/card.json`, { signal })
  if (response.status === 404) {
    throw new MediaSourceError('not-found')
  }
  if (!response.ok) {
    throw new MediaSourceError('source-unavailable')
  }

  const card = asRecord(await response.json())
  if (card?.nm_id !== id) {
    throw new MediaSourceError('source-unavailable')
  }

  // Wildberries пропускает поля для отсутствующих типов медиа.
  const media = card.media === undefined ? {} : asRecord(card.media)
  const photoCount = media?.photo_count ?? 0
  const hasVideo = media?.has_video ?? false

  if (
    !media ||
    typeof photoCount !== 'number' || !Number.isSafeInteger(photoCount) || photoCount < 0 ||
    typeof hasVideo !== 'boolean'
  ) {
    throw new MediaSourceError('source-unavailable')
  }

  const bestQuality = new Set(
    Array.isArray(media.best_qualities_photos) ? media.best_qualities_photos : [],
  )
  return { id, origin, baseUrl, photoCount, hasVideo, bestQuality }
}

/**
 * Возвращает фото карточки и признак наличия видео.
 * @param article Артикул Wildberries.
 * @param signal Сигнал отмены запроса.
 */
export async function getProductMedia(article: string, signal?: AbortSignal): Promise<ProductMedia> {
  const { baseUrl, photoCount, hasVideo, bestQuality } = await getCard(article, signal).catch(rethrowMediaError)

  const photos = Array.from({ length: photoCount }, (_, index) => {
    const id = String(index + 1)
    const downloadSize = bestQuality.has(index + 1) ? PHOTO_HQ_SIZE : PHOTO_FULL_SIZE
    return {
      id,
      previewUrl: `${baseUrl}/images/${PHOTO_PREVIEW_SIZE}/${id}.webp`,
      downloadUrl: `${baseUrl}/images/${downloadSize}/${id}.webp`,
    }
  })

  return { photos, hasVideo }
}

/**
 * Находит HLS наивысшего доступного качества или возвращает null для карточки без видео.
 * @param article Артикул Wildberries.
 * @param signal Сигнал отмены запроса.
 */
export async function getProductVideoSource(
  article: string,
  signal?: AbortSignal,
): Promise<ProductVideoSource | null> {
  const { id, origin, hasVideo } = await getCard(article, signal).catch(rethrowMediaError)
  if (!hasVideo) return null

  const volume = id % VIDEO_VOLUME_COUNT
  const part = Math.floor(id / VIDEO_PART_DIVISOR)
  const host = getBasketHost(origin, 'videonme_route_map', volume)
  if (!host) {
    throw new MediaSourceError('source-unavailable')
  }

  for (const quality of VIDEO_QUALITIES) {
    const playlistUrl = `https://${host}/vol${volume}/part${part}/${id}/hls/${quality}/index.m3u8`
    const response = await apiClient.request(playlistUrl, { signal }).catch(rethrowMediaError)
    if (response.status === 404) continue
    if (!response.ok || !(await response.text().catch(rethrowMediaError)).startsWith(HLS_HEADER)) {
      throw new MediaSourceError('source-unavailable')
    }

    return { playlistUrl, quality }
  }

  // Если CDN указал наличие видео, отсутствие плейлиста означает ошибку источника.
  throw new MediaSourceError('source-unavailable')
}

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
