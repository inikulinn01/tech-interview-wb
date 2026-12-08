import { useQuery } from '@tanstack/react-query'
import { getFixtureProductMedia } from './fixture-product-media'

export function useProductMedia(article: string) {
  return useQuery({
    queryKey: ['product-media', article],
    queryFn: ({ signal }) => getFixtureProductMedia(article, signal),
    retry: false,
    refetchOnMount: 'always',
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
  })
}
