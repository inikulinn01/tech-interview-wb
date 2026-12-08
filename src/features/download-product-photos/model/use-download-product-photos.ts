import { useRef, useState } from 'react';

import { getOriginalPhoto } from '@/entities/wildberries-media';

import { createPhotoZipDownload } from '../lib/download-photo-zip';
import type { PhotoZipDownloadProps, PhotoZipProgress } from './types';

/**
 * Скачивает ZIP и отслеживает прогресс и ошибки.
 * @param selection Артикул и выбранные фотографии.
 */
export function useDownloadProductPhotos({ article, photos, selectedIds }: PhotoZipDownloadProps) {
  const pending = useRef(false);
  const [progress, setProgress] = useState<PhotoZipProgress>();
  const [error, setError] = useState<string>();

  /** Запускает скачивание с текущим выбором фотографий. */
  async function download() {
    if (pending.current || selectedIds.length === 0) {
      return;
    }

    pending.current = true;
    setError(undefined);
    setProgress({ loaded: 0, total: selectedIds.length });

    const photosById = new Map(photos.map((photo) => [photo.id, photo]));
    let loaded = 0;
    const downloadZip = createPhotoZipDownload({
      async loadPhoto(_article, photoId, signal) {
        const photo = photosById.get(photoId);
        if (!photo) {
          throw new Error('Фотография не найдена.');
        }

        const file = await getOriginalPhoto(photo, signal);
        loaded += 1;
        setProgress({ loaded, total: selectedIds.length });
        return file;
      },
    });

    try {
      await downloadZip(article, photos, selectedIds);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Не удалось скачать ZIP. Попробуйте ещё раз.');
    } finally {
      pending.current = false;
      setProgress(undefined);
    }
  }

  return { download, progress, error };
}
