import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// #root arrives with the page rendered at build time (scripts/prerender.mjs) for readers without
// JavaScript. It stays hidden (index.html) and the browser renders the page again from scratch,
// so clear it first.
const root = document.getElementById('root')!;
root.replaceChildren();
root.removeAttribute('data-prerendered');
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
