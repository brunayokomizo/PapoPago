import axios from 'axios';

// Criamos uma instância do Axios pré-configurada.
// Quando  terminar o Spring Boot, é só  colocar 
// o link do localhost  aqui (ex: http://localhost:8080/api)
export const api = axios.create({
    baseURL: 'URL_DO_BACKEND_AQUI',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    }
});

/* Exemplo de como usar a instância do Axios para fazer uma requisição GET:
  
  import { api } from '../services/api';
  
  api.get('/despesas').then(response => {
     setListaDeDespesas(response.data);
  });
*/