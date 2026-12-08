/**
 * Запускает скачивание файла в браузере.
 * @param file Содержимое файла.
 * @param filename Предлагаемое имя файла.
 */
export function saveFile(file: Blob, filename: string) {
  const link = document.createElement('a');
  const url = URL.createObjectURL(file);

  try {
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
  } finally {
    link.remove();
    // Даём браузеру время начать скачивание перед освобождением URL.
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
