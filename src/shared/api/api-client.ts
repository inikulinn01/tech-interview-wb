import { DEFAULT_CREDENTIALS } from './constants';
import type { ApiRequestOptions, ApiResponse } from './types';

/** Ошибка запроса или чтения ответа. */
export class ApiTransportError extends Error {
  /**
   * @param message Описание ошибки транспорта.
   * @param cause Исходная ошибка.
   */
  constructor(message: string, cause: unknown) {
    super(message, { cause });
    this.name = 'ApiTransportError';
  }
}

/**
 * Выполняет запрос и передаёт статус вызывающему коду.
 * @param url Адрес ресурса.
 * @param options Параметры запроса.
 */
async function request(url: string, options: ApiRequestOptions = {}): Promise<ApiResponse> {
  const { signal, credentials = DEFAULT_CREDENTIALS } = options;
  let response: Response;

  try {
    response = await fetch(url, { signal, credentials });
  } catch (cause) {
    signal?.throwIfAborted();
    throw new ApiTransportError('Не удалось выполнить запрос', cause);
  }

  return {
    status: response.status,
    ok: response.ok,
    json: () => readBody(() => response.json(), signal),
    text: () => readBody(() => response.text(), signal),
    arrayBuffer: () => readBody(() => response.arrayBuffer(), signal),
  };
}

/**
 * Читает ответ, сохраняя исходную ошибку или отмену.
 * @template T Тип тела ответа.
 * @param read Функция чтения тела.
 * @param signal Сигнал отмены запроса.
 */
async function readBody<T>(read: () => Promise<T>, signal?: AbortSignal): Promise<T> {
  try {
    return await read();
  } catch (cause) {
    signal?.throwIfAborted();
    throw new ApiTransportError('Не удалось прочитать ответ', cause);
  }
}

/** Общий HTTP-клиент приложения. */
export const apiClient = { request };
