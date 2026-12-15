import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './tokens.css';
import './page.css';
import './widgets/widgets.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
