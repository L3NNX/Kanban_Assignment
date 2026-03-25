import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { StyleWrapper } from './components/StyleWrapper';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StyleWrapper>
      <App />
    </StyleWrapper>
  </StrictMode>
);
