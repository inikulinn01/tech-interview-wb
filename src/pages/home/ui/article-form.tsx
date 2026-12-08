import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import type { SubmitEvent } from 'react';
import { getProductMediaQueryOptions, MediaSourceError, normalizeArticle } from '@/entities/wildberries-media';
import { Button } from '@/shared/ui/button';
import { TextInput } from '@/shared/ui/text-input';
import { ErrorLabel } from '@/shared/ui/typography';

import type { ArticleFormProps } from '../types';

/**
 * Проверяет артикул и загружает медиа карточки.
 * @param props Обработчик успешной загрузки.
 */
export function ArticleForm({ onLoaded }: ArticleFormProps) {
  const queryClient = useQueryClient();
  const activeRequest = useRef<ReturnType<typeof getProductMediaQueryOptions> | undefined>(undefined);
  const [value, setValue] = useState('');
  const [error, setError] = useState<string>();
  const [loading, setLoading] = useState(false);

  useEffect(() => () => {
    const request = activeRequest.current;
    if (request) {
      activeRequest.current = undefined;
      void queryClient.cancelQueries({ queryKey: request.queryKey, exact: true });
    }
  }, [queryClient]);

  /**
   * Проверяет введённый артикул.
   * @param event Событие отправки формы.
   */
  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (activeRequest.current) return;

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

    const request = getProductMediaQueryOptions(normalizedArticle);
    activeRequest.current = request;
    setError(undefined);
    setLoading(true);

    try {
      const media = await queryClient.fetchQuery(request);
      if (activeRequest.current === request) onLoaded(normalizedArticle, media);
    } catch (cause) {
      if (activeRequest.current === request) {
        setError(cause instanceof MediaSourceError && cause.code === 'not-found'
          ? 'Карточка с таким артикулом не найдена.'
          : 'Не удалось загрузить медиа карточки. Попробуйте ещё раз.');
      }
    } finally {
      if (activeRequest.current === request) {
        activeRequest.current = undefined;
        setLoading(false);
      }
    }
  }

  /**
   * Обновляет поле и сбрасывает ошибку.
   * @param nextValue Новое значение поля.
   */
  function handleChange(nextValue: string) {
    const request = activeRequest.current;
    if (request) {
      activeRequest.current = undefined;
      void queryClient.cancelQueries({ queryKey: request.queryKey, exact: true });
      setLoading(false);
    }

    setValue(nextValue);
    setError(undefined);
  }

  return (
    <form onSubmit={(event) => { void handleSubmit(event); }} className="mt-6 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
      <TextInput
        id="article"
        label="Артикул Wildberries"
        value={value}
        onChange={handleChange}
        inputMode="numeric"
        invalid={Boolean(error)}
        describedBy={error ? 'article-error' : undefined}
      />
      {error && <ErrorLabel id="article-error">{error}</ErrorLabel>}
      <div className="grid self-end sm:col-start-2 sm:row-start-1">
        <Button type="submit" primary busy={loading}>
          {loading ? 'Загружаем карточку…' : 'Скачать фото'}
        </Button>
      </div>
    </form>
  );
}
