//Compila tudo para o HTML
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { TarefaProvider } from '../context/tarefaContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TarefaProvider>
    <App />
    </TarefaProvider>
  </StrictMode>
);
