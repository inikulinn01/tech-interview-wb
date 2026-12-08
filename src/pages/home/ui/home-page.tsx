import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { getProductMediaQueryKey } from '@/entities/wildberries-media';
import { ArticleForm } from './article-form';
import { MediaGalleryDialog } from './media-gallery-dialog';

/** Страница скачивания медиа Wildberries. */
export function HomePage() {
  const queryClient = useQueryClient();
  const [article, setArticle] = useState<string>();
  const [open, setOpen] = useState(false);

  /**
   * Открывает окно с медиа карточки.
   * @param nextArticle Артикул карточки.
   */
  function openArticle(nextArticle: string) {
    setArticle(nextArticle);
    setOpen(true);
  }

  /** Закрывает окно и отменяет запрос медиа текущей карточки. */
  function closeArticle() {
    if (article) {
      void queryClient.cancelQueries({ queryKey: getProductMediaQueryKey(article), exact: true });
    }
    setOpen(false);
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Скачать медиа Wildberries</h1>
      <ArticleForm onSubmit={openArticle} />
      <MediaGalleryDialog open={open} article={article} onClose={closeArticle} />
    </main>
  );
}
