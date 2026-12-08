import { useQuery } from '@tanstack/react-query'

import { getProductMedia } from './requests'

/** Ключ запросов медиа Wildberries. */
const PRODUCT_MEDIA_QUERY_KEY = 'product-media'

/**
 * Загружает медиа карточки из CDN Wildberries.
 * @param article Артикул карточки.
 */
export function useProductMedia(article: string) {
  return useQuery({
    queryKey: [PRODUCT_MEDIA_QUERY_KEY, article],
    queryFn: ({ signal }) => getProductMedia(article, signal),
  })
}
