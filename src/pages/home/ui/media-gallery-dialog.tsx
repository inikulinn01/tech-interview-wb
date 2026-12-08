import { Dialog } from '@/shared/ui/dialog';

import { MEDIA_GALLERY_DIALOG_WIDTH } from '../constants';
import type { MediaGalleryDialogProps } from '../types';
import { ArticleMediaStatus } from './article-media-status';

/**
 * Открывает галерею и состояния загрузки медиа карточки в одном окне.
 * @param props Артикул, состояние окна и обработчик закрытия.
 */
export function MediaGalleryDialog({ open, article, onClose }: MediaGalleryDialogProps) {
  return (
    <Dialog
      width={MEDIA_GALLERY_DIALOG_WIDTH}
      title={`Артикул ${article ?? ''}`}
      open={open}
      onClose={onClose}
      resetOnClose
    >
      {open && article && <ArticleMediaStatus key={article} article={article} />}
    </Dialog>
  );
}
