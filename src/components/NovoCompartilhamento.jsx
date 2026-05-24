import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Camera } from 'lucide-react';

export function NovoCompartilhamento() {
    const location = useLocation();
    const navigate = useNavigate();
    
    const dadosParaEditar = location.state?.dados || null;

    const [form, setForm] = useState({
        nome: '',
        apelido: '',
        telefone: '',
        inicio: '',
        avatar: ''
    });

    useEffect(() => {
        if (dadosParaEditar) {
            setForm(dadosParaEditar);
        }
    }, [dadosParaEditar]);

    const handleSalvar = (e) => {
        e.preventDefault();
        console.log("Dados Salvos:", form);
        navigate('/app/compartilhamento');
    };

    const handleImageClick = () => {
        const url = prompt("Insira a URL da imagem do avatar:", form.avatar);
        if (url !== null) setForm({ ...form, avatar: url });
    };

    return (
        <div className="tela-compartilhamento" style={{ maxWidth: '600px' }}>
            <header className="header-padrao">
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <button className="btn-acao" onClick={() => navigate(-1)}><ArrowLeft size={18} /></button>
                    <h1 className="titulo-tela" style={{ color: '#facc15' }}>
                        {dadosParaEditar ? 'Editar Dados' : 'Novo Compartilhamento'}
                    </h1>
                </div>
            </header>

            <form onSubmit={handleSalvar} className="card-pessoa" style={{ marginTop: '10px' }}>

                { }
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
                    <div
                        onClick={handleImageClick}
                        style={{
                            width: '100px', height: '100px', borderRadius: '50%',
                            backgroundColor: '#252525', border: '2px dashed #facc15',
                            cursor: 'pointer', overflow: 'hidden', display: 'flex',
                            alignItems: 'center', justifyContent: 'center', position: 'relative'
                        }}
                    >
                        {form.avatar ? (
                            <img src={form.avatar} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                            <div style={{ textAlign: 'center' }}>
                                <Camera size={24} color="#facc15" />
                                <p style={{ fontSize: '10px', color: '#a0a0a0' }}>Add Foto</p>
                            </div>
                        )}
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <div className="meta-detalhe-item">
                        <span className="detalhe-label" style={{ color: '#facc15' }}>Nome Completo</span>
                        <input
                            type="text"
                            style={{ border: 'none', borderBottom: '1px solid #facc15', background: 'transparent', color: '#fff', padding: '8px 0', outline: 'none', fontSize: '16px' }}
                            value={form.nome}
                            onChange={(e) => setForm({ ...form, nome: e.target.value })}
                            required
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '20px' }}>
                        <div className="meta-detalhe-item" style={{ flex: 1 }}>
                            <span className="detalhe-label" style={{ color: '#facc15' }}>Apelido</span>
                            <input
                                type="text"
                                style={{ border: 'none', borderBottom: '1px solid #facc15', background: 'transparent', color: '#fff', padding: '8px 0', outline: 'none', fontSize: '16px' }}
                                value={form.apelido}
                                onChange={(e) => setForm({ ...form, apelido: e.target.value })}
                            />
                        </div>
                        <div className="meta-detalhe-item" style={{ flex: 1 }}>
                            <span className="detalhe-label" style={{ color: '#facc15' }}>Telefone</span>
                            <input
                                type="text"
                                style={{ border: 'none', borderBottom: '1px solid #facc15', background: 'transparent', color: '#fff', padding: '8px 0', outline: 'none', fontSize: '16px' }}
                                value={form.telefone}
                                onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="meta-detalhe-item">
                        <span className="detalhe-label" style={{ color: '#facc15' }}>Início do Compartilhamento</span>
                        <input
                            type="text"
                            style={{ border: 'none', borderBottom: '1px solid #facc15', background: 'transparent', color: '#fff', padding: '8px 0', outline: 'none', fontSize: '16px' }}
                            placeholder="Ex: 10/05/2024"
                            value={form.inicio}
                            onChange={(e) => setForm({ ...form, inicio: e.target.value })}
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="btn-adicionar-padrao"
                    style={{
                        backgroundColor: '#facc15',
                        width: '100%',
                        marginTop: '10px',
                        gap: '10px',
                        color: '#161616',
                        fontWeight: 'bold',
                        borderRadius: '12px'
                    }}
                >
                    <Save size={18} color="#161616" />
                    {dadosParaEditar ? 'Salvar Alterações' : 'Criar Compartilhamento'}
                </button>
            </form>
        </div>
    );
}