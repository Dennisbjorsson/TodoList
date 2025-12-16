import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import { TarefaProvider } from './context/TarefaContext.jsx';
import './estilos.css'


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <TarefaProvider>
    <App />
    </TarefaProvider>
  </React.StrictMode>
);
