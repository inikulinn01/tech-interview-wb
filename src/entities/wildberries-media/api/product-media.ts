/** Фото карточки. */
export interface MediaPhoto {
  /** Порядковый номер фото, начиная с 1. */
  id: string
  /** URL превью. */
  previewUrl: string
  /** URL для скачивания. */
  downloadUrl: string
}

/** Медиа карточки. */
export interface ProductMedia {
  /** Фото в порядке карточки. */
  photos: readonly MediaPhoto[]
  /** Есть ли видео по данным CDN. */
  hasVideo: boolean
}

/** Доступный источник видео. */
export interface ProductVideoSource {
  /** URL HLS-плейлиста. */
  playlistUrl: string
  /** Метка качества CDN. */
  quality: string
}

/** Карточка не найдена или CDN недоступен. */
export type MediaSourceErrorCode = 'not-found' | 'source-unavailable'

/** Ошибка получения медиа. */
export class MediaSourceError extends Error {
  /**
   * @param code Код ошибки.
   * @param options Причина ошибки, если известна.
   */
  constructor(/** Код ошибки. */ readonly code: MediaSourceErrorCode, options?: ErrorOptions) {
    super(code, options)
    this.name = 'MediaSourceError'
  }
}
