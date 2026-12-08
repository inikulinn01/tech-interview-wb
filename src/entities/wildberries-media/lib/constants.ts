/** Публичный справочник маршрутов CDN. */
export const UPSTREAMS_URL = 'https://cdn.wbbasket.ru/api/v3/upstreams';

/** Допустимые имена корзин фото и видео. */
export const BASKET_HOST_PATTERN = /^(?:videonme-)?basket-\d+\.wbbasket\.ru$/;

/** Артикул из десятичных цифр. */
export const ARTICLE_PATTERN = /^\d+$/;

/** Число артикулов в томе фото. */
export const PHOTO_VOLUME_SIZE = 100_000;

/** Число артикулов в части тома фото. */
export const PHOTO_PART_SIZE = 1_000;

/** Число томов видео. */
export const VIDEO_VOLUME_COUNT = 144;

/** Делитель артикула для номера части в URL видео. */
export const VIDEO_PART_DIVISOR = 10_000;

/** Каталог превью на CDN. */
export const PHOTO_PREVIEW_SIZE = 'c246x328';

/** Каталог фото повышенного качества. */
export const PHOTO_HQ_SIZE = 'hq';

/** Каталог полноразмерных фото. */
export const PHOTO_FULL_SIZE = 'big';

/** Расширение полноразмерных фотографий CDN. */
export const PHOTO_FILE_EXTENSION = 'webp';

/** Заголовок HLS-плейлиста. */
export const HLS_HEADER = '#EXTM3U';

/** Варианты HLS от высокого качества к низкому. */
export const VIDEO_QUALITIES = ['2160p', '1440p', '1080p', '720p', '480p', '360p'] as const;

/** Время переиспользования найденного источника видео в миллисекундах. */
export const PRODUCT_VIDEO_SOURCE_STALE_TIME_MS = 30_000;
