import { zipSync } from 'fflate';
import { saveFile as saveBrowserFile } from '@/shared/lib/save-file';

/** Фотография из карточки товара. */
interface Photo {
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
interface PhotoZipOptions {
  /** Загружает оригинал фотографии по артикулу и ID. */
  loadPhoto: (article: string, photoId: string) => Promise<PhotoFile>;
  /** Сохраняет архив. По умолчанию запускает скачивание в браузере. */
  saveFile?: (file: Blob, filename: string) => void;
}

/**
 * Создаёт обработчик скачивания выбранных фотографий в одном ZIP.
 * @param options Загрузчик оригиналов и необязательный обработчик сохранения.
 * @returns Функция скачивания, которая объединяет одинаковые активные запросы.
 */
export function createPhotoZipDownload({
  loadPhoto,
  saveFile = saveBrowserFile,
}: PhotoZipOptions) {
  let pendingDownload: { key: string; promise: Promise<void>; } | undefined;

  /**
   * Собирает и сохраняет ZIP, сохраняя исходные байты и позиции фото.
   * @param article Артикул для загрузки фото и имени архива.
   * @param selectedPhotos Выбранные фото в порядке карточки с исходными позициями.
   */
  async function download(
    article: string,
    selectedPhotos: readonly { id: string; position: number; }[],
  ) {
    const files: Record<string, Uint8Array> = {};
    for (const { id, position } of selectedPhotos) {
      try {
        const { bytes, extension } = await loadPhoto(article, id);

        if (bytes.length === 0 || !/^[a-z0-9]+$/i.test(extension)) {
          throw new Error('Некорректные данные фотографии.');
        }

        files[`photo-${position}.${extension}`] = bytes;
      } catch (cause) {
        throw new Error(`Не удалось загрузить фото №${position}. Попробуйте ещё раз.`, { cause });
      }
    }

    const archive = zipSync(files, { level: 0 });
    saveFile(new Blob([archive], { type: 'application/zip' }), `wb-${article}-photos.zip`);
  }

  /**
   * Запускает скачивание ZIP или возвращает уже активную операцию для того же выбора.
   * @param article Артикул карточки.
   * @param photosInCardOrder Все фотографии в порядке карточки.
   * @param selectedIds ID выбранных фотографий.
   * @returns Промис, который отклоняется при недопустимом выборе, конфликте или сбое скачивания.
   */
  return function downloadSelectedPhotos(
    article: string,
    photosInCardOrder: readonly Photo[],
    selectedIds: readonly string[],
  ): Promise<void> {
    const remainingIds = new Set(selectedIds);
    const selectedPhotos = photosInCardOrder
      .map((photo, index) => ({ id: photo.id, position: index + 1 }))
      .filter(({ id }) => remainingIds.delete(id));

    if (selectedPhotos.length === 0 || remainingIds.size > 0) {
      return Promise.reject(new Error('Выберите фотографии из текущей карточки.'));
    }

    const key = JSON.stringify([article, selectedPhotos]);
    if (pendingDownload) {
      if (pendingDownload.key === key) return pendingDownload.promise;
      return Promise.reject(new Error('Дождитесь завершения текущего скачивания.'));
    }

    const promise = Promise.resolve()
      .then(() => download(article, selectedPhotos))
      .finally(() => {
        pendingDownload = undefined;
      });
    pendingDownload = { key, promise };
    return promise;
  };
}
