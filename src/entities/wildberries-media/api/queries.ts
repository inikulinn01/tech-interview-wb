import { PRODUCT_VIDEO_SOURCE_STALE_TIME_MS } from '../lib/constants';
import { getProductMedia, getProductVideoSource } from './requests';

/** Ключ запросов медиа Wildberries. */
const PRODUCT_MEDIA_QUERY_KEY = 'product-media';

/** Ключ запроса источника видео. */
const PRODUCT_VIDEO_SOURCE_QUERY_KEY = 'product-video-source';

/**
 * Возвращает ключ запроса медиа конкретной карточки.
 * @param article Артикул карточки.
 */
export function getProductMediaQueryKey(article: string) {
  return [PRODUCT_MEDIA_QUERY_KEY, article] as const;
}

/**
 * Загружает медиа карточки из CDN Wildberries.
 * @param article Артикул карточки.
 */
export function getProductMediaQueryOptions(article: string) {
  return {
    queryKey: getProductMediaQueryKey(article),
    queryFn: ({ signal }: { signal: AbortSignal; }) => getProductMedia(article, signal),
    networkMode: 'always' as const,
  };
}

/**
 * Возвращает параметры запроса источника видео по артикулу.
 * @param article Артикул карточки.
 */
export function getProductVideoSourceQueryOptions(article: string) {
  return {
    queryKey: [PRODUCT_VIDEO_SOURCE_QUERY_KEY, article] as const,
    queryFn: ({ signal }: { signal: AbortSignal; }) => getProductVideoSource(article, signal),
    staleTime: PRODUCT_VIDEO_SOURCE_STALE_TIME_MS,
    networkMode: 'always' as const,
  };
}
