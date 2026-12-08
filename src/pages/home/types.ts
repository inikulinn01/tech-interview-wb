/** Свойства формы артикула. */
export interface ArticleFormProps {
  /**
   * Передаёт проверенный артикул.
   * @param article Артикул Wildberries.
   */
  onSubmit: (article: string) => void
}

/** Свойства состояния запроса медиа. */
export interface ArticleMediaStatusProps {
  /** Артикул открытой карточки. */
  article: string
}
