import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { criarTransacao } from '../services/transacaoService';
import './Cadastro.css';

export function NovoLancamento() {
    const navigate = useNavigate();
    const [carregando, setCarregando] = useState(false);

    const [formulario, setFormulario] = useState({
        descricao: '',
        valor: '',
        data: '',
        origem: 'PIX',
        idUsuario: 1,
        idCategoria: 1,
        idConta: 1
    });

    const aplicarMascaraData = (valor) => {
        return valor
            .replace(/\D/g, '')
            .replace(/(\d{2})(\d)/, '$1/$2')
            .replace(/(\d{2})(\d)/, '$1/$2')
            .replace(/(\d{4})\d+?$/, '$1');
    };

    const handleChange = (e) => {
        let { name, value } = e.target;
        if (name === 'data') {
            value = aplicarMascaraData(value);
        }
        setFormulario(prev => ({ ...prev, [name]: value }));
    };

    const handleSalvar = async (e) => {
        e.preventDefault();

        console.log("Botão clicado! Tentando enviar dados...");

        setCarregando(true);

        try {
            const valorTexto = String(formulario.valor || '0');
            const valorLimpo = valorTexto.replace(',', '.');

            const dadosParaOJava = {
                ...formulario,
                valor: parseFloat(valorLimpo)
            };

            await criarTransacao(dadosParaOJava);
            alert("Dinheiro na conta! 💸 Lançamento salvo no Oracle.");
            navigate('/app/recebimentos');

        } catch (error) {
            console.error("Erro retornado pelo Java:", error.response?.data);

            if (error.response && error.response.data) {
                if (error.response.data.message) {
                    alert(`Ops: ${error.response.data.message}`);
                } else {
                    alert(`Erro no Servidor: Status ${error.response.status}`);
                }
            } else {
                alert("Não foi possível falar com o Java. O servidor do seu colega está rodando no IntelliJ?");
            }
        } finally {
            setFormulario({
                descricao: '', valor: '', data: '', origem: 'PIX', idUsuario: 1, idCategoria: 1, idConta: 1
            });
            setCarregando(false);
        }
    };

    return (
        <div className="tela-cadastro">
            <h1 className="titulo-tela">Novo Lançamento</h1>

            { }
            <form className="formulario" onSubmit={handleSalvar}>

                <div className="input-group">
                    <label>Descrição da Transação</label>
                    <input
                        type="text"
                        name="descricao"
                        placeholder="Ex: Salário, Venda de Bolo..."
                        value={formulario.descricao}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="linha-dupla">
                    <div className="input-group">
                        <label>Valor (R$)</label>
                        <input
                            type="text"
                            name="valor"
                            placeholder="Ex: 1500,00"
                            value={formulario.valor}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label>Data</label>
                        <input
                            type="text"
                            name="data"
                            placeholder="DD/MM/YYYY"
                            value={formulario.data}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className="input-group">
                    <label>Origem</label>
                    <select
                        name="origem"
                        value={formulario.origem}
                        onChange={handleChange}
                        required
                        style={{
                            width: '100%', padding: '12px', borderRadius: '8px',
                            background: '#1a1a1a', border: '1px solid #333',
                            color: '#fff', fontSize: '16px', outline: 'none'
                        }}
                    >
                        <option value="PIX">PIX</option>
                        <option value="TED">TED/DOC</option>
                        <option value="BOLETO">Boleto</option>
                        <option value="DINHEIRO">Dinheiro</option>
                    </select>
                </div>

                <div className="form-actions" style={{ marginTop: '30px' }}>
                    { }
                    <button type="submit" className="btn-salvar" disabled={carregando}>
                        {carregando ? 'Salvando...' : 'Gravar Transação'}
                    </button>
                </div>
            </form>
        </div>
    );
}