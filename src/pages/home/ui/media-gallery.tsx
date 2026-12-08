import { useState } from 'react'

import { ActionButton } from '@/shared/ui/action-button'
import { Checkbox } from '@/shared/ui/checkbox'

export interface MediaGalleryProps {
  photos: readonly { id: string; previewUrl: string }[]
  hasVideo: boolean
  onDownloadPhotos: (selectedIds: string[]) => void
  onDownloadVideo: () => void
  downloadingPhotos?: boolean
  downloadingVideo?: boolean
  downloadError?: string
}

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
        <p>У этой карточки нет фотографий.</p>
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
              <li
                key={id}
                className="overflow-hidden rounded-lg border border-slate-200 focus-within:ring-2 focus-within:ring-blue-600"
              >
                <img
                  className="aspect-square w-full bg-slate-100 object-contain"
                  src={previewUrl}
                  alt=""
                  loading="lazy"
                />
                <div className="p-2">
                  <Checkbox
                    checked={!excludedIds.has(id)}
                    onChange={(checked) => togglePhoto(id, checked)}
                  >
                    Фото {index + 1}
                  </Checkbox>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
      {downloadError && <p role="alert">{downloadError}</p>}
      <div className="flex flex-wrap gap-2">
        <ActionButton
          primary
          disabled={selectedIds.length === 0}
          busy={downloadingPhotos}
          onClick={() => onDownloadPhotos(selectedIds)}
        >
          Скачать фото
        </ActionButton>
        {hasVideo && (
          <ActionButton busy={downloadingVideo} onClick={onDownloadVideo}>
            Скачать видео
          </ActionButton>
        )}
      </div>
    </div>
  )
}
