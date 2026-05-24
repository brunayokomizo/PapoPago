import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowLeft, Save } from 'lucide-react';

export function EditarDespesa() {
    const location = useLocation();
    const navigate = useNavigate();

    const dadosOriginais = location.state?.dadosDaDespesa;

    const [nome, setNome] = useState('');
    const [categoria, setCategoria] = useState('');
    const [valor, setValor] = useState('');
    const [data, setData] = useState('');

    useEffect(() => {
        if (dadosOriginais) {
            setNome(dadosOriginais.nome || '');
            setCategoria(dadosOriginais.categoria || '');
            setValor(dadosOriginais.valor || '');
            setData(dadosOriginais.data || '');
        }
    }, [dadosOriginais]);

    const handleSalvar = (e) => {
        e.preventDefault();
        console.log("Despesa salva:", { nome, categoria, valor, data });
        navigate('/app/despesas');
    };

    return (
        <div className="tela-despesas" style={{ maxWidth: '600px' }}>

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
                    <h1 className="titulo-tela" style={{ color: '#ff4d4d' }}>Editar Despesa</h1>
                </div>
            </header>

            { }
            <form onSubmit={handleSalvar} className="lista-container-vermelha" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ color: '#ff4d4d', fontSize: '14px', textTransform: 'uppercase' }}>Nome da Despesa</label>
                    <input
                        type="text"
                        style={{ border: 'none', borderBottom: '1px solid #ff4d4d', background: 'transparent', color: '#fff', padding: '8px 0', outline: 'none', fontSize: '16px' }}
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                    />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ color: '#ff4d4d', fontSize: '14px', textTransform: 'uppercase' }}>Categoria</label>
                    <input
                        type="text"
                        style={{ border: 'none', borderBottom: '1px solid #ff4d4d', background: 'transparent', color: '#fff', padding: '8px 0', outline: 'none', fontSize: '16px' }}
                        value={categoria}
                        onChange={(e) => setCategoria(e.target.value)}
                    />
                </div>

                <div style={{ display: 'flex', gap: '20px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                        <label style={{ color: '#ff4d4d', fontSize: '14px', textTransform: 'uppercase' }}>Valor (R$)</label>
                        <input
                            type="text"
                            style={{ border: 'none', borderBottom: '1px solid #ff4d4d', background: 'transparent', color: '#fff', padding: '8px 0', outline: 'none', fontSize: '16px' }}
                            value={valor}
                            onChange={(e) => setValor(e.target.value)}
                            required
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                        <label style={{ color: '#ff4d4d', fontSize: '14px', textTransform: 'uppercase' }}>Data</label>
                        <input
                            type="text"
                            style={{ border: 'none', borderBottom: '1px solid #ff4d4d', background: 'transparent', color: '#fff', padding: '8px 0', outline: 'none', fontSize: '16px' }}
                            value={data}
                            onChange={(e) => setData(e.target.value)}
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="btn-adicionar-padrao"
                    style={{ backgroundColor: '#ff4d4d', width: '100%', borderRadius: '12px', marginTop: '15px', gap: '10px', fontWeight: '600' }}
                >
                    <Save size={18} color="#161616" />
                    Salvar Alterações
                </button>

            </form>
        </div>
    );
}