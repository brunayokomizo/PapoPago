import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, TrendingUp, Pencil, Trash2, RefreshCw } from 'lucide-react';
import { listarTransacoes, deletarTransacao } from '../services/transacaoService';
import './Recebimentos.css';

export function Recebimentos() {
    const navigate = useNavigate();
    const [atualizandoId, setAtualizandoId] = useState(null);
    const [transacoes, setTransacoes] = useState([]);
    const [busca, setBusca] = useState('');

    const carregarDados = async () => {
        try {
            const response = await listarTransacoes();
            const dadosDoBanco = response.data || [];
            const apenasReceitas = dadosDoBanco.filter(t => t.categoria?.id === 20);

            setTransacoes(apenasReceitas);
        } catch (error) {
            console.error("Erro ao carregar transações:", error);
        }
    };

    useEffect(() => {
        carregarDados();
    }, []);

    const handleAtualizar = (id) => {
        setAtualizandoId(id);
        carregarDados();
        setTimeout(() => {
            setAtualizandoId(null);
        }, 1000);
    };

    const handleEditar = (t) => {
        navigate(`/app/editar-lancamento/${t.id}`, { state: { dadosDaTransacao: t } });
    };

    const handleExcluir = async (id) => {
        await deletarTransacao(id);
        carregarDados();
    };

    const total = transacoes.reduce((acc, t) => acc + (t.valor || 0), 0);

    return (
        <div className="tela-recebimentos">
            <header className="header-padrao">
                <h1 className="titulo-tela" style={{ color: '#ADFF2F' }}>Recebimentos</h1>
                <button
                    className="btn-adicionar-padrao"
                    title="Adicionar Recebimento"
                    style={{ backgroundColor: '#ADFF2F' }}
                    onClick={() => navigate('/app/novo-lancamento')}
                >
                    <Plus size={24} color="#161616" />
                </button>
            </header>

            <div className="cards-container-desktop">
                <div className="card-verde">
                    <p>RECEBIDO (MÊS)</p>
                    <h2>R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h2>
                </div>

                <div className="card-busca-verde">
                    <label>LOCALIZAR</label>
                    <div className="busca-input-container-verde">
                        <input
                            type="text"
                            value={busca}
                            onChange={(e) => setBusca(e.target.value)}
                        />
                        <Search size={20} color="#ADFF2F" />
                    </div>
                </div>
            </div>

            <div className="lista-container-verde">
                <h3 className="lista-titulo">Últimos Lançamentos</h3>

                {transacoes.length > 0 ? (
                    transacoes.map((t) => (
                        <div key={t.id} className="lancamento-item">
                            <div className="lancamento-info">
                                <TrendingUp size={24} color="#ADFF2F" />
                                <div className="lancamento-textos">
                                    <h4 style={{ color: '#ADFF2F' }}>
                                        {t.descricao ? t.descricao.toUpperCase() : 'RECEITA'}
                                    </h4>
                                    <p>Receita</p>
                                </div>
                            </div>

                            <div className="lancamento-valores">
                                <h4>R$ {t.valor ? t.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : '0,00'}</h4>
                                <p>{t.data}</p>
                            </div>

                            <div className="lancamento-acoes">
                                <button
                                    className="btn-acao btn-atualizar"
                                    title="Atualizar"
                                    onClick={() => handleAtualizar(t.id)}
                                >
                                    <RefreshCw size={18} className={atualizandoId === t.id ? "icone-girando" : ""} />
                                </button>

                                <button
                                    className="btn-acao btn-editar"
                                    title="Editar"
                                    onClick={() => handleEditar(t)}
                                >
                                    <Pencil size={18} />
                                </button>

                                <button
                                    className="btn-acao btn-excluir"
                                    title="Excluir"
                                    onClick={() => handleExcluir(t.id)}
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p style={{ color: '#888', textAlign: 'center', padding: '20px 0' }}>
                        Nenhuma receita encontrada.
                    </p>
                )}
            </div>
        </div>
    );
}