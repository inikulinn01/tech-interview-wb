import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

import { getProductVideoSource } from '@/entities/wildberries-media';
import { saveFile } from '@/shared/lib/save-file';
import { Button } from '@/shared/ui/button';

import { createVideoDownload } from '../lib/download-video';
import type { VideoDownloadControlsProps } from '../types';

const downloadVideo = createVideoDownload(saveFile);

/**
 * Отменяет текущую загрузку и очищает ссылку на контроллер.
 * @param activeDownload Ссылка на контроллер активной загрузки.
 */
function abortActiveDownload(activeDownload: RefObject<AbortController | null>) {
  activeDownload.current?.abort();
  activeDownload.current = null;
}

/**
 * Запускает скачивание видео, отменяет его и позволяет повторить при ошибке.
 * @param props Артикул для поиска источника видео.
 */
export function VideoDownloadControls({ article }: VideoDownloadControlsProps) {
  const activeDownload = useRef<AbortController | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState<string>();

  useEffect(() => () => abortActiveDownload(activeDownload), []);

  /** Останавливает текущую загрузку и восстанавливает кнопку скачивания. */
  function cancelDownload() {
    abortActiveDownload(activeDownload);
    setDownloading(false);
  }

  /** Ищет лучший источник и передаёт его в модуль скачивания MP4. */
  async function startDownload() {
    if (activeDownload.current) return;

    const controller = new AbortController();
    activeDownload.current = controller;
    setDownloading(true);
    setError(undefined);

    try {
      const source = await getProductVideoSource(article, controller.signal);
      controller.signal.throwIfAborted();
      if (!source) {
        setError('Видео карточки больше недоступно.');
        return;
      }

      await downloadVideo(article, { format: 'hls', url: source.playlistUrl }, controller.signal);
    } catch {
      if (!controller.signal.aborted) {
        setError('Не удалось скачать видео.');
      }
    } finally {
      if (activeDownload.current === controller) {
        activeDownload.current = null;
        setDownloading(false);
      }
    }
  }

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
