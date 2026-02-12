import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; 
import App from './App.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import './css/estilos.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter> {/* ✅ Aquí va el Router principal */}
      <App />
    </BrowserRouter>
  </StrictMode>
);
