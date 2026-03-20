import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { OrganizApp } from './OrganizApp';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <OrganizApp />
  </StrictMode>,
)
