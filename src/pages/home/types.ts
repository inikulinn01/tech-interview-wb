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

/** Свойства кнопки скачивания ZIP с фотографиями. */
export interface PhotoZipDownloadProps {
  /** Артикул открытой карточки. */
  article: string
  /** Фотографии в порядке карточки. */
  photos: readonly MediaPhoto[]
  /** Идентификаторы выбранных фотографий. */
  selectedIds: readonly string[]
}

/** Ход загрузки файлов для ZIP. */
export interface PhotoZipProgress {
  /** Количество полученных файлов. */
  loaded: number
  /** Количество файлов в выбранном наборе. */
  total: number
}

/** Свойства галереи карточки. */
export interface MediaGalleryProps {
  /** Артикул открытой карточки. */
  article: string
  /** Фотографии в порядке карточки. */
  photos: readonly MediaPhoto[]
  /** Есть ли у карточки видео. */
  hasVideo: boolean
  /** Скачивает видео карточки. */
  onDownloadVideo?: () => void
  /** Скачивается ли видео. */
  downloadingVideo?: boolean
  /** Сообщение об ошибке скачивания. */
  downloadError?: string
}
