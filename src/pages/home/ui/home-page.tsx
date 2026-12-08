import { useState } from 'react';
import type { LoadedArticle } from '../types';
import { ArticleForm } from './article-form';
import { MediaGalleryDialog } from './media-gallery-dialog';

/** Страница скачивания медиа Wildberries. */
export function HomePage() {
  const [card, setCard] = useState<LoadedArticle>();

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Скачать медиа Wildberries</h1>
      <ArticleForm onLoaded={(article, media) => setCard({ article, media })} />
      <MediaGalleryDialog card={card} onClose={() => setCard(undefined)} />
    </main>
  );
}
