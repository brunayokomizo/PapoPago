import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Shield, Fingerprint, Volume2, Eye, Globe, Share2, BookOpen,
    HelpCircle, ChevronDown, Plus, Minus, Video, MessageSquare,
    HelpCircle as FaqIcon, Users, FileText, Mail
} from 'lucide-react';
import './Configuracoes.css';

export function Configuracoes() {
    const navigate = useNavigate();
    const [abaAberta, setAbaAberta] = useState(null);

    const [zoom, setZoom] = useState(100);

    const [is2FAEnabled, setIs2FAEnabled] = useState(false);
    const [metodo2FA, setMetodo2FA] = useState('whatsapp');
    const [contato2FA, setContato2FA] = useState('');
    const [vibracaoEnabled, setVibracaoEnabled] = useState(true);

    const ajustarZoom = (valor) => {
        const novoZoom = Math.min(Math.max(zoom + valor, 80), 150); // Limite de 80% a 150%
        setZoom(novoZoom);

        const areaPrincipal = document.querySelector('.conteudo-principal');
        if (areaPrincipal) {
            areaPrincipal.style.zoom = `${novoZoom}%`;
        }
    };

    const categorias = [
        { id: 'seguranca', titulo: 'Segurança', icone: <Shield size={20} /> },
        { id: 'tatil', titulo: 'Tátil / Háptico', icone: <Fingerprint size={20} /> },
        { id: 'audio', titulo: 'Audio', icone: <Volume2 size={20} /> },
        { id: 'visual', titulo: 'Visual', icone: <Eye size={20} /> },
        { id: 'openfinance', titulo: 'OpenFinance / B3', icone: <Globe size={20} /> },
        { id: 'compartilhamento', titulo: 'Compartilhamento', icone: <Share2 size={20} /> },
        { id: 'tutorial', titulo: 'Tutorial', icone: <BookOpen size={20} /> },
        { id: 'ajuda', titulo: 'Ajuda', icone: <HelpCircle size={20} /> },
    ];

    return (
        <div className="config-container">
            <header className="config-header">
                <h1 className="titulo-tela">Configurações</h1>
            </header>

            <div className="config-list">
                {categorias.map((cat) => (
                    <div key={cat.id} className={`config-item ${abaAberta === cat.id ? 'aberto' : ''}`}>
                        <button className="config-label" onClick={() => setAbaAberta(abaAberta === cat.id ? null : cat.id)}>
                            <div className="label-left">
                                <span className="icon-main">{cat.icone}</span>
                                {cat.titulo}
                            </div>
                            <ChevronDown className="chevron" size={20} />
                        </button>

                        <div className="config-content">

                            { }
                            {cat.id === 'seguranca' && (
                                <div className="options-inner">
                                    <button className="btn-action-line" onClick={() => navigate('/app/alterar-senha')}>
                                        Alterar Senha
                                    </button>
                                    <button className="btn-action-line">Gerar Novo Token API</button>

                                    <div className="switch-group">
                                        <span>Autenticação em 2 Etapas (2FA)</span>
                                        <label className="switch">
                                            <input
                                                type="checkbox"
                                                checked={is2FAEnabled}
                                                onChange={(e) => setIs2FAEnabled(e.target.checked)}
                                            />
                                            <span className="slider"></span>
                                        </label>
                                    </div>

                                    { }
                                    {is2FAEnabled && (
                                        <div className="box-2fa">
                                            <span style={{ fontSize: '14px', color: 'var(--texto-secundario)', marginBottom: '8px', display: 'block' }}>
                                                Método de recebimento de código:
                                            </span>
                                            <select
                                                className="input-padrao"
                                                value={metodo2FA}
                                                onChange={(e) => { setMetodo2FA(e.target.value); setContato2FA(''); }}
                                            >
                                                <option value="whatsapp">WhatsApp</option>
                                                <option value="sms">SMS</option>
                                                <option value="email">E-mail</option>
                                            </select>

                                            <input
                                                type={metodo2FA === 'email' ? 'email' : 'tel'}
                                                className="input-padrao"
                                                placeholder={metodo2FA === 'email' ? 'Digite seu e-mail...' : 'Digite o número com DDD...'}
                                                value={contato2FA}
                                                onChange={(e) => setContato2FA(e.target.value)}
                                                style={{ marginTop: '10px' }}
                                            />
                                        </div>
                                    )}
                                </div>
                            )}

                            { }
                            {cat.id === 'tatil' && (
                                <div className="options-inner">
                                    <div className="switch-group">
                                        <span>Habilitar Vibração do Dispositivo</span>
                                        <label className="switch">
                                            <input
                                                type="checkbox"
                                                checked={vibracaoEnabled}
                                                onChange={(e) => setVibracaoEnabled(e.target.checked)}
                                            />
                                            <span className="slider"></span>
                                        </label>
                                    </div>
                                </div>
                            )}

                            { }
                            {cat.id === 'visual' && (
                                <div className="options-inner">
                                    <div className="switch-group">
                                        <span>Zoom da Interface</span>
                                        <div className="zoom-controls">
                                            <button onClick={() => ajustarZoom(-10)}><Minus size={16} /></button>
                                            <span>{zoom}%</span>
                                            <button onClick={() => ajustarZoom(10)}><Plus size={16} /></button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            { }
                            {cat.id === 'tutorial' && (
                                <div className="options-inner">
                                    <button className="btn-action-line flex-btn"><Video size={18} /> Assistir Vídeo Tutorial</button>
                                    <button className="btn-action-line flex-btn"><MessageSquare size={18} /> Falar com o Chatbot</button>
                                </div>
                            )}

                            { }
                            {cat.id === 'ajuda' && (
                                <div className="options-inner">
                                    <button className="btn-action-line flex-btn"><FaqIcon size={18} /> Perguntas Frequentes (FAQ)</button>
                                    <button className="btn-action-line flex-btn"><FileText size={18} /> Documentação do Sistema</button>
                                    <button className="btn-action-line flex-btn"><Users size={18} /> Sobre os Desenvolvedores</button>
                                    <button className="btn-action-line flex-btn"><Mail size={18} /> Contato Conosco</button>
                                </div>
                            )}

                            { }
                            {['audio', 'openfinance', 'compartilhamento'].includes(cat.id) && (
                                <div className="options-inner">
                                    <div className="switch-group">
                                        <span>Ativar recursos de {cat.titulo.toLowerCase()}</span>
                                        <label className="switch">
                                            <input type="checkbox" defaultChecked />
                                            <span className="slider"></span>
                                        </label>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}