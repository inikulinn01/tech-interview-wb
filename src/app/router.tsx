import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { HomePage } from '@/pages/home';
import { NotFoundPage } from '@/pages/not-found';
import { homePath } from '@/shared/config';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={homePath} element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
