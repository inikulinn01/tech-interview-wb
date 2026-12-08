import { ActionButton } from '@/shared/ui/action-button'
import { Modal } from '@/shared/ui/modal'
import { MediaGallery } from './media-gallery'
import type { MediaGalleryProps } from './media-gallery'

export type MediaGalleryDialogState =
  | { status: 'loading' }
  | { status: 'error'; message: string; onRetry?: () => void }
  | ({ status: 'ready' } & MediaGalleryProps)

export interface MediaGalleryDialogProps {
  open: boolean
  article: string
  state: MediaGalleryDialogState
  onClose: () => void
}

export function MediaGalleryDialog({ open, article, state, onClose }: MediaGalleryDialogProps) {
  return (
    <Modal title={`Медиа товара ${article}`} open={open} onClose={onClose}>
      {state.status === 'loading' && (
        <p className="py-8 text-center" role="status">Загружаем медиа…</p>
      )}
      {state.status === 'error' && (
        <div className="space-y-4 py-4">
          <p role="alert">{state.message}</p>
          {state.onRetry && <ActionButton onClick={state.onRetry}>Повторить</ActionButton>}
        </div>
      )}
      {state.status === 'ready' && <MediaGallery key={article} {...state} />}
    </Modal>
  )
}
