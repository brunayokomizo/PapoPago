import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { RobotChat } from './RobotChat';

export function DefaultLayout() {
    const [menuAberto, setMenuAberto] = useState(false);

    return (
        <div style={{ display: 'flex', minHeight: '100vh', width: '100%', position: 'relative' }}>

            { }
            <div className={`sidebar-container ${menuAberto ? 'aberta' : ''}`}>
                {menuAberto && <div className="sidebar-overlay" onClick={() => setMenuAberto(false)}></div>}
                <Sidebar fecharMenu={() => setMenuAberto(false)} />
            </div>

            { }
            <main className="conteudo-principal" style={{ flex: 1, padding: '20px', position: 'relative' }}>

                { }
                <button
                    className="btn-hamburguer mobile-only"
                    onClick={() => setMenuAberto(!menuAberto)}
                >
                    {menuAberto ? <X size={24} color="#fff" /> : <Menu size={24} color="#fff" />}
                </button>

                <Outlet />
            </main>

            <RobotChat />
        </div>
    );
}