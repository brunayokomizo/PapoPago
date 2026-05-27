import axios from 'axios';

const API_URL = 'http://localhost:8080/transacao';

// Cria uma nova transação
export const criarTransacao = async (dados) => {
    return await axios.post(`${API_URL}/nova`, dados);
};

// Lista todas as transações
export const listarTransacoes = async () => {
    return await axios.get(API_URL);
};

// Obtém uma transação específica para edição
export const obterTransacaoPorId = async (id) => {
    return await axios.get(`${API_URL}/${id}`);
};

// Atualiza uma transação existente
export const atualizarTransacao = async (id, dados) => {
    return await axios.put(`${API_URL}/${id}`, dados);
};