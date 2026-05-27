import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { login } from '../services/authService';
import './Login.css';

export function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    const realizarLogin = async (evento) => {
        evento.preventDefault();
        try {
            await login(email, senha);
            navigate('/app/resumo'); // Redireciona para o resumo após logar
        } catch (erro) {
            alert("E-mail ou senha incorretos.");
        }
    };

    return (
        <div className="tela-login">
            <div className="login-box">
                <h2 className="login-logo">PAPO<span className="verde">PAGO</span></h2>

                <form className="login-form" onSubmit={realizarLogin}>
                    <div className="input-wrapper">
                        <Mail size={20} className="input-icon" />
                        <input
                            type="email"
                            className="login-input"
                            placeholder="Digite seu e-mail"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-wrapper">
                        <Lock size={20} className="input-icon" />
                        <input
                            type="password"
                            className="login-input"
                            placeholder="Digite sua senha"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            required
                        />
                    </div>

                    <div className="esqueci-senha">
                        <a href="#">Esqueci minha senha</a>
                    </div>

                    <button type="submit" className="btn-entrar">
                        Entrar
                    </button>
                </form>

                <div className="login-footer">
                    Ainda não tem uma conta? <Link to="/app/cadastro">Cadastre-se</Link>
                </div>
            </div>
        </div>
    );
}