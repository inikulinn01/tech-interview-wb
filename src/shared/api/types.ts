/** Параметры HTTP-запроса. */
export interface ApiRequestOptions {
  /** Сигнал отмены запроса. */
  signal?: AbortSignal;
  /** Режим отправки учётных данных. По умолчанию — omit. */
  credentials?: 'omit' | 'same-origin' | 'include';
}

/** HTTP-ответ с отложенным чтением тела. */
export interface ApiResponse {
  /** Код ответа. */
  status: number;
  /** Получен ответ с кодом 2xx. */
  ok: boolean;
  /** Читает тело ответа как JSON. */
  json(): Promise<unknown>;
  /** Читает тело ответа как текст. */
  text(): Promise<string>;
  /** Читает тело ответа как двоичные данные. */
  arrayBuffer(): Promise<ArrayBuffer>;
}
