import type { MediaPhoto, ProductMedia } from '@/entities/wildberries-media';

/** Свойства формы артикула. */
export interface ArticleFormProps {
  /**
   * Передаёт загруженные медиа карточки.
   * @param article Артикул Wildberries.
   * @param media Медиа карточки.
   */
  onLoaded: (article: string, media: ProductMedia) => void;
}

/** Загруженная карточка галереи. */
export interface LoadedArticle {
  /** Артикул Wildberries. */
  article: string;
  /** Медиа карточки. */
  media: ProductMedia;
}

/** Свойства диалога галереи. */
export interface MediaGalleryDialogProps {
  /** Карточка открытой галереи. */
  card: LoadedArticle | undefined;
  /** Закрывает окно. */
  onClose: () => void;
}

/** Свойства кнопки скачивания ZIP с фотографиями. */
export interface PhotoZipDownloadProps {
  /** Артикул открытой карточки. */
  article: string;
  /** Фотографии в порядке карточки. */
  photos: readonly MediaPhoto[];
  /** Идентификаторы выбранных фотографий. */
  selectedIds: readonly string[];
}

/** Ход загрузки файлов для ZIP. */
export interface PhotoZipProgress {
  /** Количество полученных файлов. */
  loaded: number;
  /** Количество файлов в выбранном наборе. */
  total: number;
}

/** Свойства галереи карточки. */
export interface MediaGalleryProps {
  /** Артикул открытой карточки. */
  article: string;
  /** Фотографии в порядке карточки. */
  photos: readonly MediaPhoto[];
  /** Есть ли у карточки видео. */
  hasVideo: boolean;
}

/** Свойства карточки фотографии. */
export interface MediaGalleryItemProps {
  /** URL превью фотографии. */
  previewUrl: string;
  /** Порядковый номер в галерее. */
  position: number;
  /** Выбрана ли фотография. */
  checked: boolean;
  /** Меняет состояние выбора фотографии. */
  onChange: (checked: boolean) => void;
}

/** Свойства управления скачиванием видео. */
export interface VideoDownloadControlsProps {
  /** Артикул открытой карточки. */
  article: string;
}
