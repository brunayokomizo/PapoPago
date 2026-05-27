import api from './api';

export const cadastrarUsuario = async (dadosUsuario) => {
    const resposta = await api.post('/usuario/cadastrar', dadosUsuario);
    return resposta.data;
};