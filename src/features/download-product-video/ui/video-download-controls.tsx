import { Button } from '@/shared/ui/button';

import type { VideoDownloadControlsProps } from '../model/types';
import { useDownloadProductVideo } from '../model/use-download-product-video';

/**
 * Показывает состояние скачивания и кнопки управления.
 * @param props Артикул открытой карточки.
 */
export function VideoDownloadControls({ article }: VideoDownloadControlsProps) {
  const { startDownload, cancelDownload, downloading, error } = useDownloadProductVideo(article);

  return (
    <div className="grid gap-2">
      {error && <p role="alert">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <Button busy={downloading} disabled={downloading} onClick={() => { void startDownload(); }}>
          {downloading ? 'Скачиваем видео…' : error ? 'Повторить скачивание видео' : 'Скачать видео'}
        </Button>
        {downloading && <Button onClick={cancelDownload}>Отменить скачивание видео</Button>}
      </div>
    </div>
  );
}
