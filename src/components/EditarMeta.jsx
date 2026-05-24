import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowLeft, Save } from 'lucide-react';

export function EditarMeta() {
    const location = useLocation();
    const navigate = useNavigate();

    const dadosDaMeta = location.state?.dadosDaMeta;

    const [nome, setNome] = useState('');
    const [valorTotal, setValorTotal] = useState('');
    const [valorReservado, setValorReservado] = useState('');
    const [dataFim, setDataFim] = useState('');

    useEffect(() => {
        if (dadosDaMeta) {
            setNome(dadosDaMeta.nome || '');
            setValorTotal(dadosDaMeta.total || '');
            setValorReservado(dadosDaMeta.reservado || '');
            setDataFim(dadosDaMeta.dataFim || '');
        }
    }, [dadosDaMeta]);

    const handleSalvar = (e) => {
        e.preventDefault();

        console.log("Dados atualizados:", { nome, valorTotal, valorReservado, dataFim });

        navigate('/app/metas');
    };

    return (
        <div className="tela-metas" style={{ maxWidth: '600px' }}>

            { }
            <header className="header-padrao">
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <button
                        className="btn-acao"
                        onClick={() => navigate(-1)}
                        title="Voltar"
                        style={{ border: '1px solid #333' }}
                    >
                        <ArrowLeft size={18} />
                    </button>
                    <h1 className="titulo-tela" style={{ color: '#bc84ee' }}>Editar Meta</h1>
                </div>
            </header>

            { }
            <form onSubmit={handleSalvar} className="meta-card-novo" style={{ marginTop: '10px' }}>

                <div className="meta-detalhe-item" style={{ gap: '8px' }}>
                    <span className="detalhe-label" style={{ color: '#bc84ee' }}>Nome do Objetivo</span>
                    <input
                        type="text"
                        className="busca-input-container-vermelho"
                        style={{
                            borderBottom: '1px solid #bc84ee',
                            background: 'transparent',
                            color: '#fff',
                            padding: '8px 0',
                            outline: 'none',
                            fontSize: '16px'
                        }}
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                    />
                </div>

                <div className="meta-detalhes-grid" style={{ backgroundColor: 'transparent', padding: 0, gap: '20px' }}>
                    <div className="meta-detalhe-item" style={{ gap: '8px' }}>
                        <span className="detalhe-label" style={{ color: '#bc84ee' }}>Valor Já Reservado (R$)</span>
                        <input
                            type="text"
                            style={{
                                border: 'none',
                                borderBottom: '1px solid #bc84ee',
                                background: 'transparent',
                                color: '#fff',
                                padding: '8px 0',
                                outline: 'none',
                                fontSize: '16px'
                            }}
                            value={valorReservado}
                            onChange={(e) => setValorReservado(e.target.value)}
                        />
                    </div>

                    <div className="meta-detalhe-item" style={{ gap: '8px' }}>
                        <span className="detalhe-label" style={{ color: '#bc84ee' }}>Meta Total (R$)</span>
                        <input
                            type="text"
                            style={{
                                border: 'none',
                                borderBottom: '1px solid #bc84ee',
                                background: 'transparent',
                                color: '#fff',
                                padding: '8px 0',
                                outline: 'none',
                                fontSize: '16px'
                            }}
                            value={valorTotal}
                            onChange={(e) => setValorTotal(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="meta-detalhe-item" style={{ gap: '8px' }}>
                    <span className="detalhe-label" style={{ color: '#bc84ee' }}>Data Alvo de Término</span>
                    <input
                        type="text"
                        style={{
                            border: 'none',
                            borderBottom: '1px solid #bc84ee',
                            background: 'transparent',
                            color: '#fff',
                            padding: '8px 0',
                            outline: 'none',
                            fontSize: '16px'
                        }}
                        value={dataFim}
                        onChange={(e) => setDataFim(e.target.value)}
                        placeholder="Ex: 31/12/2026"
                    />
                </div>

                { }
                <button
                    type="submit"
                    className="btn-adicionar-padrao"
                    style={{
                        backgroundColor: '#bc84ee',
                        width: '100%',
                        borderRadius: '12px',
                        marginTop: '15px',
                        gap: '10px',
                        fontWeight: '600'
                    }}
                >
                    <Save size={18} color="#161616" />
                    Salvar Alterações
                </button>

            </form>
        </div>
    );
}