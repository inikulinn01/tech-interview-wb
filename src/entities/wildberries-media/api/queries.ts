import { getProductMedia } from './requests';

/** Ключ запросов медиа Wildberries. */
const PRODUCT_MEDIA_QUERY_KEY = 'product-media';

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
