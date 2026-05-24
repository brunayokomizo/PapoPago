import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, TrendingUp, BarChart, Pencil, Trash2, RefreshCw, Bitcoin } from 'lucide-react';
import './Investimentos.css';

export function Investimentos() {
    const navigate = useNavigate();

    const [atualizandoId, setAtualizandoId] = useState(null);

    const [listaDeInvestimentos, setListaDeInvestimentos] = useState([
        { id: 1, nome: "PETR3", tipo: "Renda Variável", valor: "90,00", data: "05/03/2026" },
        { id: 2, nome: "DEBB11", tipo: "Renda Fixa", valor: "20,00", data: "20/03/2026" },
        { id: 3, nome: "BITCOIN", tipo: "Criptomoeda", valor: "70,00", data: "10/03/2026" }
    ]);

    const renderIcone = (tipo) => {
        switch (tipo) {
            case "Renda Variável": return <TrendingUp size={24} color="#f5a623" />;
            case "Renda Fixa": return <BarChart size={24} color="#f5a623" />;
            case "Criptomoeda": return <Bitcoin size={24} color="#f5a623" />;
            default: return <TrendingUp size={24} color="#f5a623" />;
        }
    };

    const handleAtualizar = (id) => {
        setAtualizandoId(id);
        setTimeout(() => {
            setAtualizandoId(null);
        }, 1000);
    };

    const handleEditar = (investimento) => {
        navigate(`/app/editar-investimento/${investimento.id}`, { state: { dadosDoInvestimento: investimento } });
    };

    return (
        <div className="tela-investimentos">

            { }
            <header className="header-padrao">
                <h1 className="titulo-tela" style={{ color: '#f5a623' }}>Investimentos</h1>
                <button
                    className="btn-adicionar-padrao"
                    onClick={() => navigate('/app/novo-lancamento')}
                    title="Adicionar Investimento"
                    style={{ backgroundColor: '#f5a623', border: 'none' }}
                >
                    <Plus size={24} color="#161616" />
                </button>
            </header>

            { }
            <div className="cards-container-desktop">
                <div className="card-investimento">
                    <p>PATRIMÔNIO</p>
                    <h2>R$ 180,00</h2>
                </div>
                <div className="card-investimento">
                    <p>RENDA VARIÁVEL</p>
                    <h2>R$ 160,00</h2>
                </div>
                <div className="card-investimento">
                    <p>RENDA FIXA</p>
                    <h2>R$ 20,00</h2>
                </div>
            </div>

            { }
            <div className="lista-container-investimentos">
                <h3 className="lista-titulo">Meus Ativos</h3>

                {listaDeInvestimentos.map((invest) => (
                    <div key={invest.id} className="lancamento-item">

                        <div className="lancamento-info">
                            <div className="icon-box-invest">
                                {renderIcone(invest.tipo)}
                            </div>
                            <div className="lancamento-textos">
                                <h4 style={{ color: '#f5a623' }}>{invest.nome}</h4>
                                <p>{invest.tipo}</p>
                            </div>
                        </div>

                        <div className="lancamento-valores">
                            <h4>R$ {invest.valor}</h4>
                            <p>{invest.data}</p>
                        </div>

                        <div className="lancamento-acoes">
                            <button
                                className="btn-acao btn-atualizar"
                                title="Atualizar"
                                onClick={() => handleAtualizar(invest.id)}
                            >
                                <RefreshCw size={18} className={atualizandoId === invest.id ? "icone-girando" : ""} />
                            </button>

                            <button
                                className="btn-acao btn-editar"
                                title="Editar"
                                onClick={() => handleEditar(invest)}
                            >
                                <Pencil size={18} />
                            </button>

                            <button className="btn-acao btn-excluir" title="Excluir">
                                <Trash2 size={18} />
                            </button>
                        </div>

                    </div>
                ))}

            </div>
        </div>
    );
}