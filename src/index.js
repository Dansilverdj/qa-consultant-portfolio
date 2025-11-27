import React from 'react';
import { createRoot } from 'react-dom/client';
// Importamos tu componente principal
import { Portfolio } from './Portfolio.jsx'; 

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <React.StrictMode>
    <Portfolio />
  </React.StrictMode>
);