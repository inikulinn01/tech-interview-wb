import { useRef, useState } from 'react';

import { apiClient } from '@/shared/api';
import { Button } from '@/shared/ui/button';

import { PHOTO_FILE_EXTENSION } from '../constants';
import { createPhotoZipDownload } from '../lib/download-photo-zip';
import type { PhotoZipDownloadProps, PhotoZipProgress } from '../types';

/**
 * Скачивает выбранные оригиналы фотографий одним архивом.
 * @param props Карточка и текущий выбор фотографий.
 */
export function PhotoZipDownload({ article, photos, selectedIds }: PhotoZipDownloadProps) {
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
      async loadPhoto(_article, photoId) {
        const photo = photosById.get(photoId);
        if (!photo) {
          throw new Error('Фотография не найдена.');
        }

        const response = await apiClient.request(photo.downloadUrl);
        if (!response.ok) {
          throw new Error('Не удалось скачать оригинал.');
        }

        const bytes = new Uint8Array(await response.arrayBuffer());
        loaded += 1;
        setProgress({ loaded, total: selectedIds.length });
        return { bytes, extension: PHOTO_FILE_EXTENSION };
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

  return (
    <div className="grid justify-items-start gap-2">
      <Button
        primary
        disabled={selectedIds.length === 0 || progress !== undefined}
        busy={progress !== undefined}
        onClick={() => { void download(); }}
      >
        {error ? 'Повторить скачивание ZIP' : 'Скачать фото'}
      </Button>
      {progress && <p role="status">Загружено фото: {progress.loaded} из {progress.total}.</p>}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
