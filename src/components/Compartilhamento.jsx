import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, User, Pencil, Trash2, RefreshCw, Phone, Calendar, Key, Eye, EyeOff } from 'lucide-react';
import './Compartilhamento.css';

export function Compartilhamento() {
    const navigate = useNavigate();

    const [atualizandoId, setAtualizandoId] = useState(null);
    const [tokensVisiveis, setTokensVisiveis] = useState({});
    const [listaCompartilhada, setListaCompartilhada] = useState([
        {
            id: 1,
            nome: "Mariana Silva",
            apelido: "Mari",
            telefone: "(11) 98888-7777",
            inicio: "10/01/2024",
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
            token: "TK-A8F9-2X4B-99ZZ"
        }
    ]);

    const podeAdicionar = listaCompartilhada.length < 1;

    const handleAtualizar = (e, id) => {
        if (!e || !id) return;
        e.preventDefault();
        e.stopPropagation();

        setAtualizandoId(id);
        console.log(`Atualizando dados de: ${id}`);

        setTimeout(() => {
            setAtualizandoId(null);
            console.log(`Dados atualizados.`);
        }, 1000);
    };

    const handleEditar = (e, pessoa) => {
        if (!e || !pessoa) return;
        e.preventDefault();
        e.stopPropagation();

        navigate(`/app/editar-compartilhamento/${pessoa.id}`, { state: { dados: pessoa } });
    };

    const toggleToken = (e, id) => {
        if (!e || !id) return;
        e.preventDefault();
        e.stopPropagation();
        setTokensVisiveis(prev => ({ ...prev, [id]: !prev[id] }));
    };

    return (
        <div className="tela-compartilhamento">
            <header className="header-padrao">
                { }
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <h1 className="titulo-tela" style={{ color: '#facc15', margin: 0 }}>Compartilhamento</h1>
                    <h2 style={{ color: '#a0a0a0', fontSize: '16px', fontWeight: 'normal', margin: 0 }}>
                        Você está compartilhando seus dados com:
                    </h2>
                </div>

                <button
                    type="button"
                    className="btn-adicionar-padrao"
                    disabled={!podeAdicionar}
                    onClick={() => navigate('/app/novo-compartilhamento')}
                    title={!podeAdicionar ? "Limite de 1 compartilhamento atingido" : "Adicionar Acesso"}
                    style={{
                        backgroundColor: '#facc15',
                        opacity: !podeAdicionar ? 0.3 : 1,
                        cursor: !podeAdicionar ? 'not-allowed' : 'pointer'
                    }}
                >
                    <Plus size={24} color="#161616" />
                </button>
            </header>

            <div className="lista-compartilhamento-grid">
                {listaCompartilhada && listaCompartilhada.length > 0 ? (
                    listaCompartilhada.map((pessoa) => (
                        <div key={pessoa.id} className="card-pessoa">
                            <div className="card-pessoa-topo">

                                { }
                                <div className="card-pessoa-identificacao">
                                    <div className="avatar-container">
                                        {pessoa.avatar ? (
                                            <img src={pessoa.avatar} alt={pessoa.nome} className="avatar-img" />
                                        ) : (
                                            <div className="avatar-placeholder"><User size={40} color="#facc15" /></div>
                                        )}
                                    </div>

                                    <div className="pessoa-info-basica">
                                        <h4>{pessoa.nome}</h4>
                                        <p>"{pessoa.apelido}"</p>
                                    </div>
                                </div>

                                { }
                                <div className="pessoa-acoes-container">
                                    <button
                                        type="button"
                                        className="btn-acao-mini"
                                        onClick={(e) => handleAtualizar(e, pessoa.id)}
                                        title="Atualizar Dados"
                                    >
                                        <RefreshCw
                                            size={18}
                                            className={atualizandoId === pessoa.id ? "icone-girando" : ""}
                                        />
                                    </button>

                                    <button
                                        type="button"
                                        className="btn-acao-mini"
                                        onClick={(e) => handleEditar(e, pessoa)}
                                        title="Editar Acesso"
                                    >
                                        <Pencil size={18} />
                                    </button>

                                    <button type="button" className="btn-acao-mini btn-excluir-mini" title="Remover Acesso">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>

                            <div className="card-pessoa-detalhes">
                                <div className="detalhe-linha">
                                    <Phone size={14} color="#facc15" />
                                    <span>{pessoa.telefone}</span>
                                </div>
                                <div className="detalhe-linha">
                                    <Calendar size={14} color="#facc15" />
                                    <span>Início: {pessoa.inicio}</span>
                                </div>

                                <div className="linha-token">
                                    <div className="token-content">
                                        <Key size={14} color="#facc15" />
                                        <span className="token-text">
                                            {tokensVisiveis[pessoa.id] ? pessoa.token : '••••••••••••••••'}
                                        </span>
                                    </div>
                                    <button type="button" className="btn-olho" onClick={(e) => toggleToken(e, pessoa.id)}>
                                        {tokensVisiveis[pessoa.id] ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div style={{ color: '#a0a0a0', textAlign: 'center', gridColumn: '1/-1', padding: '40px' }}>
                        Nenhum compartilhamento ativo.
                    </div>
                )}
            </div>
        </div>
    );
}