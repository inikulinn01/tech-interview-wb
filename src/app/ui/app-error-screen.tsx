import { homePath } from '@/shared/config';
import { Button } from '@/shared/ui/button';
import { StatusResult } from '@/shared/ui/status-result';

/** Заново загружает приложение на главной странице. */
function returnHome() {
  window.location.assign(homePath);
}

/** Показывает сообщение о сбое и действие для восстановления. */
export function AppErrorScreen() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-16">
      <StatusResult
        status="500"
        title={<h1>Что-то пошло не так</h1>}
        description="Извините, произошла ошибка. Вернитесь на главную, чтобы продолжить."
        action={
          <Button primary onClick={returnHome}>
            На главную
          </Button>
        }
      />
    </main>
  );
}
