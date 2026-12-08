import type { ProductMedia } from '../types'

/** Пространство ключей запросов тестовых медиа. */
export const FIXTURE_PRODUCT_MEDIA_QUERY_KEY = 'fixture-product-media'

/** Задержка тестового запроса в миллисекундах. */
export const FIXTURE_DELAY_MS = 450

/** Артикул карточки со сбоем при первом запросе. */
export const FIXTURE_TEMPORARY_ERROR_ARTICLE = '100004'

/** Изображение для тестовых превью и скачивания. */
const FIXTURE_IMAGE_URL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

/** Фото для тестовых карточек. */
const FIXTURE_PHOTOS = ['1', '2', '3'].map((id) => ({
  id,
  previewUrl: FIXTURE_IMAGE_URL,
  downloadUrl: FIXTURE_IMAGE_URL,
}))

/** Тестовые карточки с разным набором медиа. */
export const PRODUCT_MEDIA_FIXTURES: ReadonlyMap<string, ProductMedia> = new Map([
  ['604174866', { photos: FIXTURE_PHOTOS, hasVideo: true }],
  ['100002', { photos: FIXTURE_PHOTOS.slice(0, 2), hasVideo: false }],
  ['100003', { photos: [], hasVideo: false }],
  [FIXTURE_TEMPORARY_ERROR_ARTICLE, { photos: FIXTURE_PHOTOS, hasVideo: false }],
])
