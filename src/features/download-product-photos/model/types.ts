import type { MediaPhoto } from '@/entities/wildberries-media';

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

/** Фотография из карточки товара. */
export interface Photo {
  /** Идентификатор фотографии. */
  id: string;
}

/** Исходный файл фотографии для добавления в ZIP. */
interface PhotoFile {
  /** Байты оригинального файла. */
  bytes: Uint8Array;
  /** Расширение файла без точки. */
  extension: string;
}

/** Зависимости для загрузки фото и сохранения архива. */
export interface PhotoZipOptions {
  /** Загружает оригинал фотографии по артикулу и ID. */
  loadPhoto: (article: string, photoId: string, signal: AbortSignal) => Promise<PhotoFile>;
  /** Сохраняет архив. По умолчанию запускает скачивание в браузере. */
  saveFile?: (file: Blob, filename: string) => void;
}
