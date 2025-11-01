import React from 'react';
import ReactDOM from 'react-dom/client';
// Fix: Removed .tsx extension from module path for standard module resolution.
import App from './App';
// Fix: Removed .tsx extension from module path for standard module resolution.
import { AppProvider } from './contexts/AppContext';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <AppProvider>
      <App />
    </AppProvider>
  </React.StrictMode>
);