import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
// Font inclusi nell'app (non scaricati da internet): funzionano anche offline.
// IBM Plex Sans, lo stesso di Bilancio Pro sul Mac.
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-sans/latin-400-italic.css';
import './stile.css';

// Chiede al browser di non cancellare mai i dati salvati nel dispositivo,
// nemmeno quando la memoria scarseggia. Se non è supportato, l'app funziona lo stesso.
navigator.storage?.persist?.().catch(() => {});

createRoot(document.getElementById('app')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
