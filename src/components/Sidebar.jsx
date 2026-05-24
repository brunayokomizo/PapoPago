import { Link } from 'react-router-dom';
import './Sidebar.css';

export function Sidebar({ fecharMenu }) {
    return (
        <aside className="sidebar">
            <div className="logo-container">
                <h1 className="logo">
                    Papo<span className="verde">Pago</span>
                </h1>
            </div>

            <nav className="menu">
                <Link to="/app/resumo" className="menu-item" onClick={fecharMenu}>Resumo Financeiro</Link>
                <Link to="/app/recebimentos" className="menu-item" onClick={fecharMenu}>Recebimentos</Link>
                <Link to="/app/despesas" className="menu-item" onClick={fecharMenu}>Despesas</Link>
                <Link to="/app/investimentos" className="menu-item" onClick={fecharMenu}>Investimentos</Link>
                <Link to="/app/compartilhamento" className="menu-item" onClick={fecharMenu}>Compartilhamento</Link>
                <Link to="/app/metas" className="menu-item" onClick={fecharMenu}>Metas</Link>
            </nav>

            <div className="divider"></div>

            <nav className="menu-bottom">
                <Link to="/app/cadastro" className="menu-item" onClick={fecharMenu}>Cadastro</Link>
                <Link to="/app/configuracoes" className="menu-item" onClick={fecharMenu}>Configurações</Link>
            </nav>
        </aside>
    );
}