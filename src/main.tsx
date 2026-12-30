import '@fontsource/inter/300.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-800.css';
import '@/styles/global.scss';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router-dom';
import { createQueryClient } from '@/api/createQueryClient';
import { routeObjects } from '@/router';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App queryClient={createQueryClient()} router={createBrowserRouter(routeObjects)} />
  </StrictMode>,
);
