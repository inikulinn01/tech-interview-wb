import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { normalizeArticle } from '@/entities/wildberries-media';
import { Button } from '@/shared/ui/button';
import { TextInput } from '@/shared/ui/text-input';
import { ErrorLabel } from '@/shared/ui/typography';

import type { ArticleFormProps } from '../types';

/**
 * Проверяет и отправляет артикул.
 * @param props Обработчик отправки формы.
 */
export function ArticleForm({ onSubmit }: ArticleFormProps) {
  const [value, setValue] = useState('');
  const [error, setError] = useState<string>();

  /**
   * Проверяет введённый артикул.
   * @param event Событие отправки формы.
   */
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const article = value.trim();

    if (!article) {
      setError('Введите артикул.');
      return;
    }

    const normalizedArticle = normalizeArticle(article);
    if (normalizedArticle === undefined) {
      setError('Введите корректный числовой артикул.');
      return;
    }

    setError(undefined);
    onSubmit(normalizedArticle);
  }

  /**
   * Обновляет поле и сбрасывает ошибку.
   * @param nextValue Новое значение поля.
   */
  function handleChange(nextValue: string) {
    setValue(nextValue);
    setError(undefined);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 grid gap-2">
      <div className="grid items-end gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
        <TextInput
          id="article"
          label="Артикул Wildberries"
          value={value}
          onChange={handleChange}
          inputMode="numeric"
          invalid={Boolean(error)}
          describedBy={error ? 'article-error' : undefined}
        />
        <Button type="submit" primary>Скачать фото</Button>
      </div>
      {error && <ErrorLabel id="article-error">{error}</ErrorLabel>}
    </form>
  );
}
