import { useState } from 'react'

import { Button } from '@/shared/ui/button'
import { Checkbox } from '@/shared/ui/checkbox'

import type { MediaGalleryProps } from '../types'
import { MediaGalleryItem } from './media-gallery-item'

/**
 * Показывает фотографии и управляет выбором внутри карточки.
 * @param props Данные карточки и доступные действия скачивания.
 */
export function MediaGallery({
  photos,
  hasVideo,
  onDownloadPhotos,
  onDownloadVideo,
  downloadingPhotos,
  downloadingVideo,
  downloadError,
}: MediaGalleryProps) {
  const [excludedIds, setExcludedIds] = useState<Set<string>>(() => new Set())
  const selectedIds = photos.filter(({ id }) => !excludedIds.has(id)).map(({ id }) => id)
  const allSelected = selectedIds.length === photos.length

  /**
   * Меняет выбор отдельного фото.
   * @param id Идентификатор фото.
   * @param checked Новое состояние чекбокса.
   */
  function togglePhoto(id: string, checked: boolean) {
    setExcludedIds((previous) => {
      const next = new Set(previous)
      if (checked) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <div className="space-y-4">
      {photos.length === 0 ? (
        <p role="status">У карточки нет фотографий.</p>
      ) : (
        <>
          <Checkbox
            checked={allSelected}
            indeterminate={!allSelected && selectedIds.length > 0}
            onChange={(checked) =>
              setExcludedIds(checked ? new Set() : new Set(photos.map(({ id }) => id)))
            }
          >
            Выбрать все
          </Checkbox>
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
        </>
      )}
      {downloadError && <p role="alert">{downloadError}</p>}
      {(onDownloadPhotos || (hasVideo && onDownloadVideo)) && (
        <div className="flex flex-wrap gap-2">
          {onDownloadPhotos && (
            <Button
              primary
              disabled={selectedIds.length === 0}
              busy={downloadingPhotos}
              onClick={() => onDownloadPhotos(selectedIds)}
            >
              Скачать фото
            </Button>
          )}
          {hasVideo && onDownloadVideo && (
            <Button busy={downloadingVideo} onClick={onDownloadVideo}>
              Скачать видео
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
