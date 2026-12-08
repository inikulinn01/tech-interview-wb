import { useQuery } from '@tanstack/react-query'

import { getFixtureProductMedia } from './requests'

/** Ключ запросов тестовых медиа. */
const FIXTURE_PRODUCT_MEDIA_QUERY_KEY = 'fixture-product-media'

/**
 * Загружает тестовые медиа через TanStack Query.
 * @param article Артикул карточки.
 */
export function useProductMedia(article: string) {
  return useQuery({
    queryKey: [FIXTURE_PRODUCT_MEDIA_QUERY_KEY, article],
    queryFn: ({ signal }) => getFixtureProductMedia(article, signal),
  })
}
