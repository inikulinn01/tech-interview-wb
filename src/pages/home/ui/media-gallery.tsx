import { useState } from 'react';

import { PhotoZipDownload } from '@/features/download-product-photos';
import { VideoDownloadControls } from '@/features/download-product-video';
import { Checkbox } from '@/shared/ui/checkbox';

import type { MediaGalleryProps } from '../types';
import { MediaGalleryItem } from './media-gallery-item';

/**
 * Показывает фотографии и управляет выбором внутри карточки.
 * @param props Данные карточки и доступные действия скачивания.
 */
export function MediaGallery({
  article,
  photos,
  hasVideo,
}: MediaGalleryProps) {
  const [excludedIds, setExcludedIds] = useState<Set<string>>(() => new Set());
  const selectedIds = photos.filter(({ id }) => !excludedIds.has(id)).map(({ id }) => id);
  const allSelected = selectedIds.length === photos.length;

  /**
   * Меняет выбор отдельного фото.
   * @param id Идентификатор фото.
   * @param checked Новое состояние чекбокса.
   */
  function togglePhoto(id: string, checked: boolean) {
    setExcludedIds((previous) => {
      const next = new Set(previous);
      if (checked) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <div className="flex min-h-0 flex-col">
      <div className="flex shrink-0 flex-wrap items-start gap-x-4 gap-y-2 border-b border-gray-200 pb-3">
        {photos.length > 0 && (
          <div className="self-center">
            <Checkbox
              checked={allSelected}
              indeterminate={!allSelected && selectedIds.length > 0}
              onChange={(checked) =>
                setExcludedIds(checked ? new Set() : new Set(photos.map(({ id }) => id)))
              }
            >
              Выбрать все
            </Checkbox>
          </div>
        )}
        <div className="flex flex-wrap items-start gap-2">
          <PhotoZipDownload article={article} photos={photos} selectedIds={selectedIds} />
          {hasVideo && <VideoDownloadControls article={article} />}
        </div>
      </div>
      {photos.length === 0 ? (
        <p className="pt-3" role="status">У карточки нет фотографий.</p>
      ) : (
        <div className="min-h-0 overflow-y-auto overscroll-contain px-1 pt-3 pb-1">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {photos.map(({ id, previewUrl }, index) => (
              <MediaGalleryItem
                key={id}
                previewUrl={previewUrl}
                position={index + 1}
                checked={!excludedIds.has(id)}
                onChange={(checked) => togglePhoto(id, checked)}
              />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
