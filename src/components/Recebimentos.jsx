import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Briefcase, Code, PiggyBank, Pencil, Trash2, RefreshCw } from 'lucide-react';
import './Recebimentos.css';

export function Recebimentos() {
    const navigate = useNavigate();
    const [atualizandoId, setAtualizandoId] = useState(null);

    const [listaRecebimentos] = useState([
        { id: 1, nome: "SALÁRIO", tipo: "Emprego", valor: "2300,00", data: "05/03/2026", cor: "#a1f52c", icone: "Briefcase" },
        { id: 2, nome: "FREELANCER", tipo: "Freelancer", valor: "500,00", data: "02/03/2026", cor: "#3b82f6", icone: "Code" },
        { id: 3, nome: "INVEST B3", tipo: "Investimento", valor: "100,00", data: "25/02/2026", cor: "#f5a623", icone: "PiggyBank" }
    ]);

    const renderIcone = (iconeNome, cor) => {
        switch (iconeNome) {
            case "Briefcase": return <Briefcase size={24} color={cor} />;
            case "Code": return <Code size={24} color={cor} />;
            case "PiggyBank": return <PiggyBank size={24} color={cor} />;
            default: return <Briefcase size={24} color={cor} />;
        }
    };

    const handleAtualizar = (e, id) => {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        setAtualizandoId(id);
        setTimeout(() => setAtualizandoId(null), 1000);
    };

    const handleEditar = (e, item) => {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        navigate(`/app/editar-lancamento/${item.id}`, { state: { dados: item } });
    };

    return (
        <div className="tela-recebimentos">
            <header className="header-padrao">
                <h1 className="titulo-tela" style={{ color: '#a1f52c' }}>Recebimentos</h1>
                <button
                    type="button"
                    className="btn-adicionar-padrao"
                    onClick={() => navigate('/app/novo-lancamento')}
                    title="Adicionar Recebimento"
                >
                    <Plus size={24} color="#161616" />
                </button>
            </header>

            <div className="cards-container-desktop">
                <div className="card-verde">
                    <p>RECEBIDO (MÊS)</p>
                    <h2>R$ 2.900,00</h2>
                </div>

                <div className="card-busca-verde">
                    <label>LOCALIZAR</label>
                    <div className="busca-input-container-verde">
                        <input type="text" />
                        <Search size={20} color="#a1f52c" />
                    </div>
                </div>
            </div>

            <div className="lista-container-verde">
                <h3 className="lista-titulo">Últimos Lançamentos</h3>

                { }
                {listaRecebimentos.map((item) => (
                    <div key={item.id} className="lancamento-item">
                        <div className="lancamento-info">
                            <div className="icon-box">
                                {renderIcone(item.icone, item.cor)}
                            </div>
                            <div className="lancamento-textos">
                                <h4 style={{ color: item.cor }}>{item.nome}</h4>
                                <p>{item.tipo}</p>
                            </div>
                        </div>
                        <div className="lancamento-valores">
                            <h4>R$ {item.valor}</h4>
                            <p>{item.data}</p>
                        </div>

                        { }
                        <div className="lancamento-acoes">
                            <button
                                type="button"
                                className="btn-acao btn-atualizar"
                                title="Atualizar"
                                onClick={(e) => handleAtualizar(e, item.id)}
                            >
                                <RefreshCw size={18} className={atualizandoId === item.id ? "icone-girando" : ""} />
                            </button>

                            <button
                                type="button"
                                className="btn-acao btn-editar"
                                title="Editar"
                                onClick={(e) => handleEditar(e, item)}
                            >
                                <Pencil size={18} />
                            </button>

                            <button type="button" className="btn-acao btn-excluir" title="Excluir">
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                ))}

            </div>
        </div>
    );
}