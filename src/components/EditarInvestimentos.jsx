import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowLeft, Save } from 'lucide-react';

export function EditarInvestimento() {
    const location = useLocation();
    const navigate = useNavigate();

    const dadosOriginais = location.state?.dadosDoInvestimento;

    const [nome, setNome] = useState('');
    const [tipo, setTipo] = useState('');
    const [valor, setValor] = useState('');
    const [data, setData] = useState('');

    useEffect(() => {
        if (dadosOriginais) {
            setNome(dadosOriginais.nome || '');
            setTipo(dadosOriginais.tipo || '');
            setValor(dadosOriginais.valor || '');
            setData(dadosOriginais.data || '');
        }
    }, [dadosOriginais]);

    const handleSalvar = (e) => {
        e.preventDefault();
        console.log("Investimento salvo:", { nome, tipo, valor, data });
        navigate('/app/investimentos');
    };

    return (
        <div className="tela-investimentos" style={{ maxWidth: '600px' }}>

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
                    <h1 className="titulo-tela" style={{ color: '#f5a623' }}>Editar Ativo</h1>
                </div>
            </header>

            { }
            <form onSubmit={handleSalvar} className="lista-container-investimentos" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ color: '#f5a623', fontSize: '14px', textTransform: 'uppercase' }}>Nome do Ativo (Ticker)</label>
                    <input
                        type="text"
                        style={{ border: 'none', borderBottom: '1px solid #f5a623', background: 'transparent', color: '#fff', padding: '8px 0', outline: 'none', fontSize: '16px' }}
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                    />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ color: '#f5a623', fontSize: '14px', textTransform: 'uppercase' }}>Tipo de Investimento</label>
                    <input
                        type="text"
                        style={{ border: 'none', borderBottom: '1px solid #f5a623', background: 'transparent', color: '#fff', padding: '8px 0', outline: 'none', fontSize: '16px' }}
                        value={tipo}
                        onChange={(e) => setTipo(e.target.value)}
                        placeholder="Ex: Renda Variável, Renda Fixa..."
                    />
                </div>

                <div style={{ display: 'flex', gap: '20px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                        <label style={{ color: '#f5a623', fontSize: '14px', textTransform: 'uppercase' }}>Valor Total (R$)</label>
                        <input
                            type="text"
                            style={{ border: 'none', borderBottom: '1px solid #f5a623', background: 'transparent', color: '#fff', padding: '8px 0', outline: 'none', fontSize: '16px' }}
                            value={valor}
                            onChange={(e) => setValor(e.target.value)}
                            required
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                        <label style={{ color: '#f5a623', fontSize: '14px', textTransform: 'uppercase' }}>Data de Aquisição</label>
                        <input
                            type="text"
                            style={{ border: 'none', borderBottom: '1px solid #f5a623', background: 'transparent', color: '#fff', padding: '8px 0', outline: 'none', fontSize: '16px' }}
                            value={data}
                            onChange={(e) => setData(e.target.value)}
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="btn-adicionar-padrao"
                    style={{ backgroundColor: '#f5a623', width: '100%', borderRadius: '12px', marginTop: '15px', gap: '10px', fontWeight: '600' }}
                >
                    <Save size={18} color="#161616" />
                    Salvar Alterações
                </button>

            </form>
        </div>
    );
}