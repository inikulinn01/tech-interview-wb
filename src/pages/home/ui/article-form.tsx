import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Button } from '@/shared/ui/button'
import { TextInput } from '@/shared/ui/text-input'

interface ArticleFormProps {
  onSubmit: (article: string) => void
}

export function ArticleForm({ onSubmit }: ArticleFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState<string>()

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    const article = value.trim()

    if (!article) {
      setError('Введите артикул.')
      return
    }

    if (!/^\d+$/.test(article) || !/[1-9]/.test(article)) {
      setError('Введите артикул цифрами.')
      return
    }

    setError(undefined)
    onSubmit(article)
  }

  function handleChange(nextValue: string) {
    setValue(nextValue)
    setError(undefined)
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 grid gap-2">
      <label htmlFor="article" className="font-medium">Артикул Wildberries</label>
      <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
        <TextInput
          id="article"
          value={value}
          onChange={handleChange}
          inputMode="numeric"
          invalid={Boolean(error)}
          describedBy={error ? 'article-error' : undefined}
        />
        <Button type="submit" primary>Скачать фото</Button>
      </div>
      {error && <p id="article-error" role="alert" className="text-sm text-red-700">{error}</p>}
    </form>
  )
}
