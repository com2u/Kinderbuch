import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { rolleKopfAktivieren } from './api/rolleKopf';
import { App } from './app/App';
import './app/styles.css';

rolleKopfAktivieren();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
