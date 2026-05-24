import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Rocket, Pencil, Trash2, RefreshCw } from 'lucide-react';
import './Metas.css';

export function Metas() {
    const navigate = useNavigate();

    const [atualizandoId, setAtualizandoId] = useState(null);

    const [listaDeMetas, setListaDeMetas] = useState([
        { id: 1, nome: "Carro", progresso: 95, dataInicio: "01/01/2024", dataFim: "31/12/2026", reservado: "25.000,00", total: "50.000,00" },
        { id: 2, nome: "Casa", progresso: 5, dataInicio: "15/02/2024", dataFim: "15/02/2034", reservado: "10.000,00", total: "200.000,00" },
        { id: 3, nome: "Viagem", progresso: 5, dataInicio: "10/03/2024", dataFim: "10/03/2025", reservado: "500,00", total: "10.000,00" }
    ]);

    const podeAdicionar = listaDeMetas.length < 3;

    const handleAtualizar = (id) => {
        setAtualizandoId(id);

        setTimeout(() => {
            setAtualizandoId(null);
            console.log(`Cartão ${id} atualizado com sucesso!`);
        }, 1000);
    };

    const handleEditar = (meta) => {
        navigate(`/app/editar-meta/${meta.id}`, { state: { dadosDaMeta: meta } });
    };

    return (
        <div className="tela-metas">

            { }
            <header className="header-padrao">
                <h1 className="titulo-tela" style={{ color: '#bc84ee' }}>Metas</h1>
                <button
                    className="btn-adicionar-padrao"
                    disabled={!podeAdicionar}
                    onClick={() => navigate('/app/nova-meta')}
                    title={!podeAdicionar ? "Você atingiu o limite máximo de 3 metas" : "Adicionar nova meta"}
                    style={{
                        backgroundColor: '#bc84ee',
                        ...(!podeAdicionar ? { opacity: 0.3, cursor: 'not-allowed' } : {})
                    }}
                >
                    <Plus size={24} color="#161616" />
                </button>
            </header>

            { }
            <div className="lista-metas-container">
                {listaDeMetas.map((meta) => (
                    <div key={meta.id} className="meta-card-novo">

                        { }
                        <div className="meta-cabecalho">
                            <div className="meta-identificacao">
                                <div className="icon-box-meta">
                                    <Rocket size={24} color="#bc84ee" />
                                </div>
                                <h3 style={{ color: '#bc84ee' }}>{meta.nome}</h3>
                            </div>

                            <div className="meta-acoes-topo">
                                { }
                                <button
                                    className="btn-acao btn-atualizar"
                                    title="Atualizar"
                                    onClick={() => handleAtualizar(meta.id)}
                                >
                                    <RefreshCw
                                        size={18}
                                        className={atualizandoId === meta.id ? "icone-girando" : ""}
                                    />
                                </button>

                                { }
                                <button
                                    className="btn-acao btn-editar"
                                    title="Editar Meta"
                                    onClick={() => handleEditar(meta)}
                                >
                                    <Pencil size={18} />
                                </button>

                                <button className="btn-acao btn-excluir" title="Excluir Meta">
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Meio: Barra de Progresso */}
                        <div className="meta-progresso-section">
                            <div className="progress-container-meta">
                                <div className="progress-fill-meta" style={{ width: `${meta.progresso}%` }}></div>
                            </div>
                            <span className="meta-percentage-texto">{meta.progresso}%</span>
                        </div>

                        { }
                        <div className="meta-detalhes-grid">
                            <div className="meta-detalhe-item">
                                <span className="detalhe-label">Data Início</span>
                                <span className="detalhe-valor">{meta.dataInicio}</span>
                            </div>
                            <div className="meta-detalhe-item">
                                <span className="detalhe-label">Data Término</span>
                                <span className="detalhe-valor">{meta.dataFim}</span>
                            </div>
                            <div className="meta-detalhe-item">
                                <span className="detalhe-label">Reservado</span>
                                <span className="detalhe-valor destaque">R$ {meta.reservado}</span>
                            </div>
                            <div className="meta-detalhe-item">
                                <span className="detalhe-label">Valor Total</span>
                                <span className="detalhe-valor">R$ {meta.total}</span>
                            </div>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
}