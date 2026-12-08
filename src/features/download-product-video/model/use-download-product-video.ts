import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

import { getProductVideoSourceQueryOptions } from '@/entities/wildberries-media';
import { saveFile } from '@/shared/lib/save-file';

import { createVideoDownload } from '../lib/download-video';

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
 * Управляет скачиванием видео, отменой и состоянием операции.
 * @param article Артикул для поиска источника видео.
 */
export function useDownloadProductVideo(article: string) {
  const queryClient = useQueryClient();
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
      const source = await queryClient.query(getProductVideoSourceQueryOptions(article));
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

  return { startDownload, cancelDownload, downloading, error };
}
