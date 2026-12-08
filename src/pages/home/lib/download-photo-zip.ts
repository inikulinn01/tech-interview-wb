import { zipSync } from 'fflate'
import { saveFile as saveBrowserFile } from '@/shared/lib/save-file'

interface Photo {
  id: string
}

interface PhotoFile {
  bytes: Uint8Array
  extension: string
}

interface PhotoZipOptions {
  loadPhoto: (article: string, photoId: string) => Promise<PhotoFile>
  saveFile?: (file: Blob, filename: string) => void
}

export function createPhotoZipDownload({
  loadPhoto,
  saveFile = saveBrowserFile,
}: PhotoZipOptions) {
  let pendingDownload: { key: string; promise: Promise<void> } | undefined

  async function download(
    article: string,
    selectedPhotos: readonly { id: string; position: number }[],
  ) {
    const files: Record<string, Uint8Array> = {}
    for (const { id, position } of selectedPhotos) {
      try {
        const { bytes, extension } = await loadPhoto(article, id)

        if (bytes.length === 0 || !/^[a-z0-9]+$/i.test(extension)) {
          throw new Error('Некорректные данные фотографии.')
        }

        files[`photo-${position}.${extension}`] = bytes
      } catch (cause) {
        throw new Error(`Не удалось загрузить фото №${position}. Попробуйте ещё раз.`, { cause })
      }
    }

    const archive = zipSync(files, { level: 0 })
    saveFile(new Blob([archive], { type: 'application/zip' }), `wb-${article}-photos.zip`)
  }

  return (
    article: string,
    photosInCardOrder: readonly Photo[],
    selectedIds: readonly string[],
  ): Promise<void> => {
    const remainingIds = new Set(selectedIds)
    const selectedPhotos = photosInCardOrder
      .map((photo, index) => ({ id: photo.id, position: index + 1 }))
      .filter(({ id }) => remainingIds.delete(id))

    if (selectedPhotos.length === 0 || remainingIds.size > 0) {
      return Promise.reject(new Error('Выберите фотографии из текущей карточки.'))
    }

    const key = JSON.stringify([article, selectedPhotos])
    if (pendingDownload) {
      if (pendingDownload.key === key) return pendingDownload.promise
      return Promise.reject(new Error('Дождитесь завершения текущего скачивания.'))
    }

    const promise = Promise.resolve()
      .then(() => download(article, selectedPhotos))
      .finally(() => {
        pendingDownload = undefined
      })
    pendingDownload = { key, promise }
    return promise
  }
}
