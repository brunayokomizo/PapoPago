import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, TrendingUp, BarChart, Pencil, Trash2, RefreshCw, Bitcoin, Search } from 'lucide-react';
import { listarTransacoes, deletarTransacao } from '../services/transacaoService';
import './Investimentos.css';

export function Investimentos() {
    const navigate = useNavigate();
    const [atualizandoId, setAtualizandoId] = useState(null);
    const [investimentos, setInvestimentos] = useState([]);
    const [busca, setBusca] = useState(''); // Estado para busca

    const carregarDados = async () => {
        try {
            const response = await listarTransacoes();
            const dados = response.data || [];
            // Filtro para investimentos (ID 22)
            const apenasInvestimentos = dados.filter(t => t.categoria?.id === 22);
            setInvestimentos(apenasInvestimentos);
        } catch (error) {
            console.error("Erro ao carregar investimentos:", error);
        }
    };

    useEffect(() => {
        carregarDados();
    }, []);

    // Filtro da pesquisa
    const investimentosFiltrados = investimentos.filter(i =>
        i.descricao?.toLowerCase().includes(busca.toLowerCase())
    );

    const totalPatrimonio = investimentos.reduce((acc, t) => acc + (t.valor || 0), 0);

    const renderIcone = (tipo) => {
        return <TrendingUp size={24} color="#f5a623" />;
    };

    const handleAtualizar = (id) => {
        setAtualizandoId(id);
        carregarDados();
        setTimeout(() => setAtualizandoId(null), 1000);
    };

    const handleExcluir = async (id) => {
        await deletarTransacao(id);
        carregarDados();
    };

    return (
        <div className="tela-investimentos">
            <header className="header-padrao">
                <h1 className="titulo-tela" style={{ color: '#f5a623' }}>Investimentos</h1>
                <button
                    className="btn-adicionar-padrao"
                    onClick={() => navigate('/app/novo-lancamento')}
                    style={{ backgroundColor: '#f5a623', border: 'none' }}
                >
                    <Plus size={24} color="#161616" />
                </button>
            </header>

            <div className="cards-container-desktop">
                <div className="card-investimento">
                    <p>PATRIMÔNIO TOTAL</p>
                    <h2>R$ {totalPatrimonio.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h2>
                </div>

                <div className="card-busca-investimentos">
                    <label>LOCALIZAR</label>
                    <div className="busca-input-container-vermelho">
                        <input
                            type="text"
                            placeholder="Pesquisar..."
                            value={busca}
                            onChange={(e) => setBusca(e.target.value)}
                        />
                        <Search size={20} color="#f5a623" />
                    </div>
                </div>
            </div>

            <div className="lista-container-investimentos">
                <h3 className="lista-titulo">Meus Ativos</h3>

                {investimentosFiltrados.length > 0 ? (
                    investimentosFiltrados.map((invest) => (
                        <div key={invest.id} className="lancamento-item">
                            <div className="lancamento-info">
                                <div className="icon-box-invest">
                                    {renderIcone(invest.descricao)}
                                </div>
                                <div className="lancamento-textos">
                                    <h4 style={{ color: '#f5a623' }}>{invest.descricao?.toUpperCase()}</h4>
                                    <p>Investimento</p>
                                </div>
                            </div>

                            <div className="lancamento-valores">
                                <h4>R$ {invest.valor?.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h4>
                                <p>{invest.data}</p>
                            </div>

                            <div className="lancamento-acoes">
                                <button className="btn-acao" onClick={() => handleAtualizar(invest.id)}>
                                    <RefreshCw size={18} className={atualizandoId === invest.id ? "icone-girando" : ""} />
                                </button>
                                <button className="btn-acao" onClick={() => navigate(`/app/editar-lancamento/${invest.id}`, { state: { dadosDaTransacao: invest } })}>
                                    <Pencil size={18} />
                                </button>
                                <button className="btn-acao" onClick={() => handleExcluir(invest.id)}>
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p style={{ color: '#888', textAlign: 'center', padding: '20px' }}>Nenhum investimento encontrado.</p>
                )}
            </div>
        </div>
    );
}