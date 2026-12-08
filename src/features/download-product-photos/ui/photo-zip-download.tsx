import { Button } from '@/shared/ui/button';

import type { PhotoZipDownloadProps } from '../model/types';
import { useDownloadProductPhotos } from '../model/use-download-product-photos';

/**
 * Показывает кнопку скачивания выбранных фото и состояние загрузки.
 * @param props Карточка и текущий выбор фотографий.
 */
export function PhotoZipDownload(props: PhotoZipDownloadProps) {
  const { selectedIds } = props;
  const { download, progress, error } = useDownloadProductPhotos(props);

  return (
    <div className="grid justify-items-start gap-2">
      <Button
        primary
        disabled={selectedIds.length === 0 || progress !== undefined}
        busy={progress !== undefined}
        onClick={() => { void download(); }}
      >
        {error ? 'Повторить скачивание ZIP' : 'Скачать фото'}
      </Button>
      {progress && <p role="status">Загружено фото: {progress.loaded} из {progress.total}.</p>}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
