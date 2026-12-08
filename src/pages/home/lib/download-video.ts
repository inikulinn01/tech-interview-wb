/** Источник видео: готовый MP4 или HLS-плейлист выбранного качества. */
export type VideoDownloadSource = {
  format: 'mp4' | 'hls';
  url: string;
};

/** Передаёт готовый файл браузеру для сохранения под указанным именем. */
type SaveVideoFile = (file: Blob, filename: string) => void;

/**
 * Создаёт обработчик скачивания MP4 и переиспользует активную загрузку для того же артикула.
 * @param saveFile Функция сохранения готового файла.
 * @returns Обработчик скачивания видео по артикулу.
 */
export function createVideoDownload(saveFile: SaveVideoFile) {
  const pendingDownloads = new Map<string, {
    promise: Promise<void>;
    signal?: AbortSignal;
  }>();

  /**
   * Скачивает видео и сохраняет его как wb-<артикул>.mp4.
   * @param article Артикул карточки.
   * @param source Адрес и формат видео.
   * @param signal Сигнал отмены новой загрузки.
   * @returns Промис, который завершается после передачи файла на сохранение.
   */
  return function downloadVideo(
    article: string,
    source: VideoDownloadSource,
    signal?: AbortSignal,
  ): Promise<void> {
    if (signal?.aborted) {
      return Promise.reject(signal.reason);
    }

    const pending = pendingDownloads.get(article);
    if (pending && !pending.signal?.aborted) {
      return pending.promise;
    }

    const download = (async () => {
      const file = source.format === 'mp4'
        ? await fetchMp4(source.url, signal)
        : await remuxHls(source.url, signal);

      signal?.throwIfAborted();
      saveFile(file, `wb-${article}.mp4`);
    })().finally(() => {
      if (pendingDownloads.get(article)?.promise === download) {
        pendingDownloads.delete(article);
      }
    });

    pendingDownloads.set(article, { promise: download, signal });
    return download;
  };
}

/**
 * Загружает готовый MP4 и проверяет, что ответ содержит файл.
 * @param url Адрес MP4.
 * @param signal Сигнал отмены загрузки.
 * @returns Файл с типом video/mp4.
 */
async function fetchMp4(url: string, signal?: AbortSignal): Promise<Blob> {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error('Не удалось скачать видео.');
  }

  const file = await response.blob();
  if (!file.size) {
    throw new Error('Источник вернул пустой видеофайл.');
  }

  return file.slice(0, file.size, 'video/mp4');
}

/**
 * Упаковывает дорожки HLS в MP4 без перекодирования.
 * @param url Адрес HLS-плейлиста.
 * @param signal Сигнал отмены загрузки и упаковки.
 * @returns MP4 с исходными видео- и аудиодорожками.
 */
async function remuxHls(url: string, signal?: AbortSignal): Promise<Blob> {
  const { BufferTarget, Conversion, HLS_FORMATS, Input, Mp4OutputFormat, Output, UrlSource } =
    await import('mediabunny');
  signal?.throwIfAborted();

  const input = new Input({
    formats: HLS_FORMATS,
    source: new UrlSource(url, { getRetryDelay: () => null }),
  });
  const cancel = () => input.dispose();
  signal?.addEventListener('abort', cancel, { once: true });

  try {
    const target = new BufferTarget();
    const output = new Output({ format: new Mp4OutputFormat(), target });
    const conversion = await Conversion.init({
      input,
      output,
      copy: { mode: 'forced' },
      tracks: 'all',
      showWarnings: false,
    });

    const lostMediaTrack = conversion.discardedTracks.some(
      ({ track }) => track.isVideoTrack() || track.isAudioTrack(),
    );
    const hasVideo = conversion.utilizedTracks.some((track) => track.isVideoTrack());
    if (!conversion.isValid || lostMediaTrack || !hasVideo) {
      throw new Error('Не удалось упаковать видео в MP4 с сохранением исходных дорожек.');
    }

    await conversion.execute();
    if (!target.buffer?.byteLength) {
      throw new Error('После упаковки получился пустой видеофайл.');
    }

    return new Blob([target.buffer], { type: 'video/mp4' });
  } catch (error) {
    signal?.throwIfAborted();
    throw error;
  } finally {
    signal?.removeEventListener('abort', cancel);
    input.dispose();
  }
}
