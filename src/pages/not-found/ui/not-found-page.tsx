import { Link } from 'react-router-dom';

import { homePath } from '@/shared/config';
import { StatusResult } from '@/shared/ui/status-result';

export function NotFoundPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <StatusResult
        status="404"
        title={<h1>Страница не найдена</h1>}
        action={
          <Link className="text-blue-700 underline" to={homePath}>
            На главную
          </Link>
        }
      />
    </main>
  );
}
