import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, ShoppingCart, Pill, Car, Pencil, Trash2, RefreshCw } from 'lucide-react';
import './Despesas.css';

export function Despesas() {
    const navigate = useNavigate();

    const [atualizandoId, setAtualizandoId] = useState(null);

    const [listaDeDespesas, setListaDeDespesas] = useState([
        { id: 1, nome: "MERCADO", categoria: "Alimentação", valor: "400,00", data: "05/03/2026" },
        { id: 2, nome: "FARMÁCIA", categoria: "Saúde", valor: "100,00", data: "02/03/2026" },
        { id: 3, nome: "UBER", categoria: "Transporte", valor: "150,00", data: "25/02/2026" }
    ]);

    const renderIcone = (nome) => {
        switch (nome) {
            case "MERCADO": return <ShoppingCart size={24} color="#ff4d4d" />;
            case "FARMÁCIA": return <Pill size={24} color="#ff4d4d" />;
            case "UBER": return <Car size={24} color="#ff4d4d" />;
            default: return <ShoppingCart size={24} color="#ff4d4d" />;
        }
    };

    const handleAtualizar = (id) => {
        setAtualizandoId(id);
        setTimeout(() => {
            setAtualizandoId(null);
        }, 1000);
    };

    const handleEditar = (despesa) => {
        navigate(`/app/editar-despesa/${despesa.id}`, { state: { dadosDaDespesa: despesa } });
    };

    return (
        <div className="tela-despesas">

            { }
            <header className="header-padrao">
                <h1 className="titulo-tela" style={{ color: '#ff4d4d' }}>Despesas</h1>
                <button
                    className="btn-adicionar-padrao"
                    onClick={() => navigate('/app/novo-lancamento')}
                    title="Adicionar Despesa"
                    style={{ backgroundColor: '#ff4d4d' }}
                >
                    <Plus size={24} color="#161616" />
                </button>
            </header>

            { }
            <div className="cards-container-desktop">
                <div className="card-vermelho">
                    <p>RETIRADA (MÊS)</p>
                    <h2>R$ 650,00</h2>
                </div>

                <div className="card-busca-vermelho">
                    <label>LOCALIZAR</label>
                    <div className="busca-input-container-vermelho">
                        <input type="text" />
                        <Search size={20} color="#ff4d4d" />
                    </div>
                </div>
            </div>

            { }
            <div className="lista-container-vermelha">
                <h3 className="lista-titulo">Últimas Retiradas</h3>

                { }
                {listaDeDespesas.map((despesa) => (
                    <div key={despesa.id} className="lancamento-item">

                        <div className="lancamento-info">
                            <div className="icon-box">
                                {renderIcone(despesa.nome)}
                            </div>
                            <div className="lancamento-textos">
                                <h4 style={{ color: '#ff4d4d' }}>{despesa.nome}</h4>
                                <p>{despesa.categoria}</p>
                            </div>
                        </div>

                        <div className="lancamento-valores">
                            <h4>R$ {despesa.valor}</h4>
                            <p>{despesa.data}</p>
                        </div>

                        <div className="lancamento-acoes">
                            <button
                                className="btn-acao btn-atualizar"
                                title="Atualizar"
                                onClick={() => handleAtualizar(despesa.id)}
                            >
                                <RefreshCw size={18} className={atualizandoId === despesa.id ? "icone-girando" : ""} />
                            </button>

                            <button
                                className="btn-acao btn-editar"
                                title="Editar"
                                onClick={() => handleEditar(despesa)}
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