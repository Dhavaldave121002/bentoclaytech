import './index.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootEl = document.getElementById('root');

if (rootEl && rootEl.hasChildNodes()) {
  ReactDOM.hydrateRoot(
    rootEl,
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else if (rootEl) {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

// Smoothly reveal root once React has mounted and CSS is active
if (rootEl) {
  requestAnimationFrame(() => {
    rootEl.classList.add('loaded');
  });
  setTimeout(() => {
    if (!rootEl.classList.contains('loaded')) {
      rootEl.classList.add('loaded');
    }
  }, 50);
}
