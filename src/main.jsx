import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { ContentProvider } from './data/ContentProvider';
import { LanguageProvider } from './i18n/LanguageProvider';

// /admin — tahrirlash rejimi (alohida bo'lak: oddiy mehmon uni yuklamaydi)
const AdminApp = lazy(() => import('./admin/AdminApp.jsx'));
const route = window.location.pathname.replace(/\/+$/, '');
const isAdmin = route === '/admin';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ContentProvider>
      <LanguageProvider>
        {isAdmin ? (
          <Suspense fallback={null}>
            <AdminApp />
          </Suspense>
        ) : (
          <App />
        )}
      </LanguageProvider>
    </ContentProvider>
  </StrictMode>,
);
