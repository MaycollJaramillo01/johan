import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './routes/AppRoutes';
import './styles/global.css';
import { initGA4 } from './state/analytics';

initGA4(import.meta.env.VITE_GA4_ID || '');

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
