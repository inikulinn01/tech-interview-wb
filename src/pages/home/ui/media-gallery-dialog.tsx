import { Button } from '@/shared/ui/button'
import { Dialog } from '@/shared/ui/dialog'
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
    <Dialog width={760} resetOnClose title={`Медиа товара ${article}`} open={open} onClose={onClose}>
      {state.status === 'loading' && (
        <p className="py-8 text-center" role="status">Загружаем медиа…</p>
      )}
      {state.status === 'error' && (
        <div className="space-y-4 py-4">
          <p role="alert">{state.message}</p>
          {state.onRetry && <Button onClick={state.onRetry}>Повторить</Button>}
        </div>
      )}
      {state.status === 'ready' && <MediaGallery key={article} {...state} />}
    </Dialog>
  )
}
