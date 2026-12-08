/** Свойства управления скачиванием видео. */
export interface VideoDownloadControlsProps {
  /** Артикул открытой карточки. */
  article: string;
}

/** Источник видео: готовый MP4 или HLS-плейлист выбранного качества. */
export type VideoDownloadSource = {
  /** Формат источника. */
  format: 'mp4' | 'hls';
  /** Адрес источника. */
  url: string;
};

/** Передаёт готовый файл браузеру для сохранения под указанным именем. */
export type SaveVideoFile = (file: Blob, filename: string) => void;
