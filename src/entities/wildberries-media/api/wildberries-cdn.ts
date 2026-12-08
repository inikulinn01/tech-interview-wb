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
 * Выполняет запрос к CDN без учётных данных.
 * @param url Адрес ресурса.
 * @param signal Сигнал отмены запроса.
 */
export async function fetchCdn(url: string, signal?: AbortSignal): Promise<Response> {
  try {
    return await fetch(url, { credentials: 'omit', signal })
  } catch (cause) {
    signal?.throwIfAborted()
    throw new MediaSourceError('source-unavailable', { cause })
  }
}

/**
 * Читает тело ответа и сохраняет причину ошибки.
 * @template T Тип прочитанного значения.
 * @param read Функция чтения тела.
 * @param signal Сигнал отмены запроса.
 */
async function readCdnBody<T>(read: () => Promise<T>, signal?: AbortSignal): Promise<T> {
  try {
    return await read()
  } catch (cause) {
    signal?.throwIfAborted()
    throw new MediaSourceError('source-unavailable', { cause })
  }
}

/**
 * Читает JSON из ответа CDN.
 * @param response Ответ CDN.
 * @param signal Сигнал отмены запроса.
 */
export function readCdnJson(response: Response, signal?: AbortSignal): Promise<unknown> {
  return readCdnBody(() => response.json(), signal)
}

/**
 * Читает текст из ответа CDN.
 * @param response Ответ CDN.
 * @param signal Сигнал отмены запроса.
 */
export function readCdnText(response: Response, signal?: AbortSignal): Promise<string> {
  return readCdnBody(() => response.text(), signal)
}

/**
 * Загружает таблицы маршрутизации исходных корзин CDN.
 * @param signal Сигнал отмены запроса.
 */
export async function getOriginRoutes(signal?: AbortSignal) {
  const response = await fetchCdn(UPSTREAMS_URL, signal)
  if (!response.ok) {
    throw new MediaSourceError('source-unavailable')
  }

  const upstreams = asRecord(await readCdnJson(response, signal))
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
