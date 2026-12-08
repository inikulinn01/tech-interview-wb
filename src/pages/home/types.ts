import type { MediaPhoto } from '@/entities/wildberries-media'

/** Свойства формы артикула. */
export interface ArticleFormProps {
  /**
   * Передаёт проверенный артикул.
   * @param article Артикул Wildberries.
   */
  onSubmit: (article: string) => void
}

/** Свойства состояния запроса медиа. */
export interface ArticleMediaStatusProps {
  /** Артикул открытой карточки. */
  article: string
}

/** Свойства диалога галереи. */
export interface MediaGalleryDialogProps {
  /** Открыто ли окно. */
  open: boolean
  /** Артикул открытой карточки. */
  article: string | undefined
  /** Закрывает окно. */
  onClose: () => void
}

/** Свойства галереи карточки. */
export interface MediaGalleryProps {
  /** Артикул открытой карточки. */
  article: string
  /** Фотографии в порядке карточки. */
  photos: readonly Pick<MediaPhoto, 'id' | 'previewUrl'>[]
  /** Есть ли у карточки видео. */
  hasVideo: boolean
  /**
   * Скачивает выбранные фотографии.
   * @param selectedIds Идентификаторы фото в порядке карточки.
   */
  onDownloadPhotos?: (selectedIds: string[]) => void
  /** Скачиваются ли фотографии. */
  downloadingPhotos?: boolean
  /** Сообщение об ошибке скачивания. */
  downloadError?: string
}

/** Свойства управления скачиванием видео. */
export interface VideoDownloadControlsProps {
  /** Артикул открытой карточки. */
  article: string
}
