/** Свойства компонента. */
export interface TextInputProps {
  /** Идентификатор поля для метки. */
  id: string;
  /** Видимая подпись поля. */
  label: string;
  /** Текущее значение. */
  value: string;
  /**
   * Сообщает об изменении поля.
   * @param value Новое значение.
   */
  onChange: (value: string) => void;
  /** Предпочтительный режим экранной клавиатуры. */
  inputMode?: 'numeric';
  /** Идентификатор текста подсказки или ошибки. */
  describedBy?: string;
  /** Есть ли ошибка ввода. */
  invalid?: boolean;
}
