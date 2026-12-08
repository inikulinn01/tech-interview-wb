import { MediaSourceError, useProductMedia } from '@/entities/wildberries-media';
import { Button } from '@/shared/ui/button';

import type { ArticleMediaStatusProps } from '../types';
import { MediaGallery } from './media-gallery';

/**
 * Показывает галерею или состояние запроса медиа.
 * @param props Артикул для запроса.
 */
export function ArticleMediaStatus({ article }: ArticleMediaStatusProps) {
  const { data, error, fetchStatus, isPending, refetch } = useProductMedia(article);

  if (fetchStatus === 'paused') {
    return <p role="status">Ожидаем подключения к сети…</p>;
  }

  if (isPending || fetchStatus === 'fetching') {
    return <p role="status">Загружаем медиа карточки…</p>;
  }

  if (error instanceof MediaSourceError && error.code === 'not-found') {
    return <p role="alert">Карточка с таким артикулом не найдена.</p>;
  }

  if (error) {
    return (
      <div className="grid justify-items-start gap-3">
        <p role="alert">Не удалось загрузить медиа карточки.</p>
        <Button onClick={() => { void refetch(); }}>Повторить</Button>
      </div>
    );
  }

  if (!data) {
    return <p role="status">У карточки нет фотографий.</p>;
  }

  return <MediaGallery article={article} photos={data.photos} hasVideo={data.hasVideo} />;
}
