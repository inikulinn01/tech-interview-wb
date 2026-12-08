import { Dialog } from '@/shared/ui/dialog';

import { MEDIA_GALLERY_DIALOG_WIDTH } from '../constants';
import type { MediaGalleryDialogProps } from '../types';
import { MediaGallery } from './media-gallery';

/**
 * Показывает загруженную галерею карточки.
 * @param props Карточка и обработчик закрытия.
 */
export function MediaGalleryDialog({ card, onClose }: MediaGalleryDialogProps) {
  return (
    <Dialog
      width={MEDIA_GALLERY_DIALOG_WIDTH}
      title={`Артикул ${card?.article ?? ''}`}
      open={Boolean(card)}
      onClose={onClose}
      resetOnClose
    >
      {card && <MediaGallery key={card.article} article={card.article} {...card.media} />}
    </Dialog>
  );
}
