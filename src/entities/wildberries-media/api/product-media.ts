export interface MediaPhoto {
  id: string
  previewUrl: string
  downloadUrl: string
}

export interface ProductMedia {
  photos: readonly MediaPhoto[]
  hasVideo: boolean
}

export interface ProductVideoSource {
  playlistUrl: string
  quality: string
}

export type MediaSourceErrorCode = 'not-found' | 'source-unavailable'

export class MediaSourceError extends Error {
  constructor(readonly code: MediaSourceErrorCode, options?: ErrorOptions) {
    super(code, options)
    this.name = 'MediaSourceError'
  }
}
