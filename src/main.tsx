import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import App from './App.tsx';
import './index.css';

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Pages are pre-rendered to HTML at build time (scripts/prerender.mjs) so Google and AI tools can read them.
// In that case we hydrate the existing HTML; in the AI Studio preview / dev server the root is empty.
if (container.firstElementChild) {
  hydrateRoot(container, app, {
    // Small layout differences (e.g. desktop vs mobile hero) are fixed on the client; no need to log them.
    onRecoverableError: () => {},
  });
} else {
  createRoot(container).render(app);
}
