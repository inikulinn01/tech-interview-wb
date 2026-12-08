import { useState } from 'react'
import { Dialog } from '@/shared/ui/dialog'
import { ArticleForm } from './article-form'
import { ArticleMediaStatus } from './article-media-status'

/** Страница скачивания медиа Wildberries. */
export function HomePage() {
  const [article, setArticle] = useState<string>()
  const [open, setOpen] = useState(false)

  /**
   * Открывает окно с медиа карточки.
   * @param nextArticle Артикул карточки.
   */
  function openArticle(nextArticle: string) {
    setArticle(nextArticle)
    setOpen(true)
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Скачать медиа Wildberries</h1>
      <ArticleForm onSubmit={openArticle} />
      <Dialog open={open} title={`Артикул ${article ?? ''}`} onClose={() => setOpen(false)}>
        {open && article && <ArticleMediaStatus key={article} article={article} />}
      </Dialog>
    </main>
  )
}
