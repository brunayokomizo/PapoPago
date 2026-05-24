import { Mail, Lock } from 'lucide-react';
import './Login.css';

export function Login() {
    const realizarLogin = (evento) => {
        evento.preventDefault();
        console.log("Tentando fazer login...");
    };

    return (
        <div className="tela-login">
            <div className="login-box">

                {}
                <h2 className="login-logo">PAPO<span className="verde">PAGO</span></h2>

                {}
                <form className="login-form" onSubmit={realizarLogin}>

                    <div className="input-wrapper">
                        <Mail size={20} className="input-icon" />
                        <input
                            type="email"
                            className="login-input"
                            placeholder="Digite seu e-mail"
                            required
                        />
                    </div>

                    <div className="input-wrapper">
                        <Lock size={20} className="input-icon" />
                        <input
                            type="password"
                            className="login-input"
                            placeholder="Digite sua senha"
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
                    Ainda não tem uma conta? <a href="#">Cadastre-se</a>
                </div>

            </div>
        </div>
    );
}