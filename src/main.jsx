import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

// Entry point (loaded by index.html): renders the page into <div id="root">.
// StrictMode only adds extra checks during `npm run dev`; it has no effect on the live site.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
