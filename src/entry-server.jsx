import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import AppRoutes from './AppRoutes';

export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url} future={{ v7_relativeSplatPath: true }}>
        <AppRoutes />
      </StaticRouter>
    </React.StrictMode>
  );
}
