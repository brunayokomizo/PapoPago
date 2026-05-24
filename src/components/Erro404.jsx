import { Home, SearchX } from 'lucide-react';
import './Erro404.css';

export function Erro404() {
    return (
        <div className="tela-erro">
            <SearchX size={80} color="#a1f52c" style={{ marginBottom: '20px' }} />
            <h1 className="erro-numero">404</h1>
            <h2 className="erro-titulo">Página não encontrada</h2>
            <p className="erro-descricao">
                Ops! Parece que você se perdeu. A página que você está tentando acessar não existe, foi removida ou está temporariamente indisponível.
            </p>

            {}
            <button className="btn-voltar">
                <Home size={20} />
                Voltar para o Início
            </button>
        </div>
    );
}