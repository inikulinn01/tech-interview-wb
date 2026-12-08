import { useQuery } from '@tanstack/react-query'

import { FIXTURE_PRODUCT_MEDIA_QUERY_KEY } from './fixture/constants'
import { getFixtureProductMedia } from './fixture/fixture-product-media'

/**
 * Загружает тестовые медиа через TanStack Query.
 * @param article Артикул карточки.
 */
export function useProductMedia(article: string) {
  return useQuery({
    queryKey: [FIXTURE_PRODUCT_MEDIA_QUERY_KEY, article],
    queryFn: ({ signal }) => getFixtureProductMedia(article, signal),
    retry: false,
    refetchOnMount: 'always',
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
  })
}
