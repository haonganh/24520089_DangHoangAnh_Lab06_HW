import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { startCoreWebVitals } from './lib/observability';

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found.');
startCoreWebVitals();
createRoot(root).render(<StrictMode><App /></StrictMode>);
