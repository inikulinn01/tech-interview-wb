import { apiClient, ApiTransportError } from '@/shared/api'

import { BASKET_HOST_PATTERN, UPSTREAMS_URL } from './constants'
import { MediaSourceError } from './product-media'

/** Ключи таблиц корзин фото и видео. */
type RouteMap = 'mediabasket_route_map' | 'videonme_route_map'

/**
 * Возвращает объект или undefined.
 * @param value Значение ответа CDN.
 */
export function asRecord(value: unknown): Record<string, unknown> | undefined {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : undefined
}

/**
 * Запрашивает ресурс Wildberries без учётных данных.
 * @param url Адрес ресурса CDN.
 * @param signal Сигнал отмены запроса.
 */
export function requestCdn(url: string, signal?: AbortSignal) {
  return apiClient.request(url, { credentials: 'omit', signal })
}

/**
 * Преобразует ошибку транспорта в ошибку источника медиа.
 * @param error Ошибка запроса или обработки ответа.
 */
export function rethrowMediaError(error: unknown): never {
  if (error instanceof ApiTransportError) {
    throw new MediaSourceError('source-unavailable', { cause: error })
  }
  throw error
}

/**
 * Загружает таблицы маршрутизации исходных корзин CDN.
 * @param signal Сигнал отмены запроса.
 */
export async function getOriginRoutes(signal?: AbortSignal) {
  const response = await requestCdn(UPSTREAMS_URL, signal)
  if (!response.ok) {
    throw new MediaSourceError('source-unavailable')
  }

  const upstreams = asRecord(await response.json())
  const origin = asRecord(upstreams?.origin)
  if (!origin) {
    throw new MediaSourceError('source-unavailable')
  }

  return origin
}

/**
 * Находит корзину для тома CDN.
 * @param origin Таблицы исходных корзин.
 * @param routeMap Таблица фото или видео.
 * @param volume Номер тома.
 */
export function getBasketHost(
  origin: Record<string, unknown>,
  routeMap: RouteMap,
  volume: number,
): string | undefined {
  const routes = origin[routeMap]
  if (!Array.isArray(routes)) {
    throw new MediaSourceError('source-unavailable')
  }

  for (const value of routes) {
    const route = asRecord(value)
    if (route?.method !== 'range' || !Array.isArray(route.hosts)) continue

    for (const candidate of route.hosts) {
      const target = asRecord(candidate)
      const from = target?.vol_range_from
      const to = target?.vol_range_to
      const host = target?.host
      if (
        typeof from !== 'number' || !Number.isSafeInteger(from) ||
        typeof to !== 'number' || !Number.isSafeInteger(to) ||
        typeof host !== 'string' || !BASKET_HOST_PATTERN.test(host)
      ) {
        throw new MediaSourceError('source-unavailable')
      }
      if (from <= volume && volume <= to) return host
    }

    return undefined
  }

  throw new MediaSourceError('source-unavailable')
}
