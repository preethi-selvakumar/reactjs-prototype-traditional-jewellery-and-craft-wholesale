import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './assets/css/style.css';
import './assets/css/responsive.css'
import { AppProvider } from './context/AppContext.jsx'; 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Wrap the App component with AppProvider */}
    <AppProvider>
      <App />
    </AppProvider>
  </StrictMode>,
);