import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, ShoppingCart, Pill, Car, Pencil, Trash2, RefreshCw } from 'lucide-react';
import { listarTransacoes, deletarTransacao } from '../services/transacaoService';
import './Despesas.css';

export function Despesas() {
    const navigate = useNavigate();
    const [transacoes, setTransacoes] = useState([]);
    const [atualizandoId, setAtualizandoId] = useState(null);

    const carregarDados = async () => {
        try {
            const response = await listarTransacoes();
            const filtradas = response.data.filter(t => t.categoria?.id === 21);
            setTransacoes(filtradas);
        } catch (error) {
            console.error("Erro ao carregar despesas:", error);
        }
    };

    useEffect(() => {
        carregarDados();
    }, []);

    const renderIcone = (descricao) => {
        const desc = descricao?.toUpperCase() || "";
        if (desc.includes("MERCADO")) return <ShoppingCart size={24} color="#ff4d4d" />;
        if (desc.includes("FARMÁCIA") || desc.includes("REMEDIO")) return <Pill size={24} color="#ff4d4d" />;
        if (desc.includes("UBER") || desc.includes("GASOLINA")) return <Car size={24} color="#ff4d4d" />;
        return <ShoppingCart size={24} color="#ff4d4d" />;
    };

    const handleAtualizar = (id) => {
        setAtualizandoId(id);
        carregarDados();
        setTimeout(() => setAtualizandoId(null), 1000);
    };

    const handleExcluir = async (id) => {
        if (window.confirm("Deseja excluir esta despesa?")) {
            await deletarTransacao(id);
            carregarDados();
        }
    };

    const totalDespesas = transacoes.reduce((acc, t) => acc + (t.valor || 0), 0);

    return (
        <div className="tela-despesas">
            <header className="header-padrao">
                <h1 className="titulo-tela" style={{ color: '#ff4d4d' }}>Despesas</h1>
                <button
                    className="btn-adicionar-padrao"
                    onClick={() => navigate('/app/novo-lancamento')}
                    style={{ backgroundColor: '#ff4d4d' }}
                >
                    <Plus size={24} color="#161616" />
                </button>
            </header>

            <div className="cards-container-desktop">
                <div className="card-vermelho">
                    <p>RETIRADA (MÊS)</p>
                    <h2>R$ {totalDespesas.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h2>
                </div>

                <div className="card-busca-vermelho">
                    <label>LOCALIZAR</label>
                    <div className="busca-input-container-vermelho">
                        <input type="text" placeholder="Pesquisar..." />
                        <Search size={20} color="#ff4d4d" />
                    </div>
                </div>
            </div>

            <div className="lista-container-vermelha">
                <h3 className="lista-titulo">Últimas Retiradas</h3>

                {transacoes.map((t) => (
                    <div key={t.id} className="lancamento-item">
                        <div className="lancamento-info">
                            <div className="icon-box">
                                {renderIcone(t.descricao)}
                            </div>
                            <div className="lancamento-textos">
                                <h4 style={{ color: '#ff4d4d' }}>{t.descricao?.toUpperCase()}</h4>
                                <p>Despesa</p>
                            </div>
                        </div>

                        <div className="lancamento-valores">
                            <h4>R$ {t.valor?.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h4>
                            <p>{t.data}</p>
                        </div>

                        <div className="lancamento-acoes">
                            <button className="btn-acao" onClick={() => handleAtualizar(t.id)}>
                                <RefreshCw size={18} className={atualizandoId === t.id ? "icone-girando" : ""} />
                            </button>

                            <button className="btn-acao" onClick={() => navigate(`/app/editar-despesa/${t.id}`)}>
                                <Pencil size={18} />
                            </button>

                            <button className="btn-acao" onClick={() => handleExcluir(t.id)}>
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}