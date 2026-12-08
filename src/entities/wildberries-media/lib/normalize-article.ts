import { ARTICLE_PATTERN } from './constants';

/**
 * Возвращает канонический положительный артикул.
 * @param article Артикул в виде строки.
 */
export function normalizeArticle(article: string): string | undefined {
  const id = Number(article);

  if (ARTICLE_PATTERN.test(article) && Number.isSafeInteger(id) && id > 0) {
    return String(id);
  }
}
