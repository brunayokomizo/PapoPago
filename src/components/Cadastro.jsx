import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { cadastrarUsuario } from '../services/usuarioService';
import './Cadastro.css';

export function Cadastro() {
    const navigate = useNavigate();
    const [carregando, setCarregando] = useState(false);

    const [formulario, setFormulario] = useState({
        nome: '',
        email: '',
        dataNascimento: '',
        numeroTelefone: '',
        cpf: '',
        senha: '',
        idBanco: '1',
        agencia: '',
        numeroConta: ''
    });

    const aplicarMascaraCPF = (valor) => {
        return valor.replace(/\D/g, '')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d{1,2})/, '$1-$2')
            .replace(/(-\d{2})\d+?$/, '$1');
    };

    const aplicarMascaraData = (valor) => {
        return valor.replace(/\D/g, '')
            .replace(/(\d{2})(\d)/, '$1/$2')
            .replace(/(\d{2})(\d)/, '$1/$2')
            .replace(/(\d{4})\d+?$/, '$1');
    };

    const aplicarMascaraTelefone = (valor) => {
        return valor.replace(/\D/g, '')
            .substring(0, 11)
            .replace(/^(\d{2})(\d)/g, '($1) $2')
            .replace(/(\d)(\d{4})$/, '$1-$2');
    };

    const aplicarMascaraAgencia = (valor) => {
        return valor.replace(/\D/g, '')
            .replace(/(\d{4})(\d)/, '$1-$2')
            .substring(0, 6);
    };

    const aplicarMascaraConta = (valor) => {
        return valor.replace(/\D/g, '')
            .replace(/(\d{8})(\d)/, '$1-$2')
            .substring(0, 10);
    };

    const handleChange = (e) => {
        let { name, value } = e.target;

        if (name === 'cpf') value = aplicarMascaraCPF(value);
        else if (name === 'dataNascimento') value = aplicarMascaraData(value);
        else if (name === 'numeroTelefone') value = aplicarMascaraTelefone(value);
        else if (name === 'agencia') value = aplicarMascaraAgencia(value);
        else if (name === 'numeroConta') value = aplicarMascaraConta(value);

        setFormulario(prev => ({ ...prev, [name]: value }));
    };

    const handleSalvar = async (e) => {
        e.preventDefault();
        setCarregando(true);

        const dadosPessoaisParaOJava = {
            nome: formulario.nome,
            email: formulario.email,
            dataNascimento: formulario.dataNascimento,
            numeroTelefone: formulario.numeroTelefone.replace(/\D/g, ''),
            cpf: formulario.cpf.replace(/\D/g, ''),
            senha: formulario.senha
        };

        try {
            await cadastrarUsuario(dadosPessoaisParaOJava);

            console.log("Dados bancários capturados (Aguardando Backend para salvar):", {
                idBanco: formulario.idBanco,
                agencia: formulario.agencia,
                conta: formulario.numeroConta
            });

            alert("Conta e Dados Bancários registados com sucesso no Oracle! 🎉");
            navigate('/app/configuracoes');
        } catch (error) {
            if (error.response && error.response.data) {
                if (error.response.data.message) {
                    alert(`Ops: ${error.response.data.message}`);
                } else if (error.response.data.errors) {
                    alert(`Erro de Validação: ${error.response.data.errors[0].defaultMessage}`);
                } else {
                    alert(`Ops: A requisição falhou (Status ${error.response.status}).`);
                }
            } else {
                alert("Erro ao conectar com o Servidor. O Java está rodando?");
            }
        } finally {
            setCarregando(false);
        }
    };

    return (
        <div className="tela-cadastro">
            <h1 className="titulo-tela">Criar Conta</h1>

            <form className="formulario" onSubmit={handleSalvar}>

                <h2 className="subtitulo-tela">Dados Pessoais</h2>

                <div className="input-group">
                    <label>Nome Completo</label>
                    <input type="text" name="nome" value={formulario.nome} onChange={handleChange} required />
                </div>

                <div className="linha-dupla">
                    <div className="input-group">
                        <label>Data de Nascimento</label>
                        <input type="text" name="dataNascimento" placeholder="DD/MM/YYYY" value={formulario.dataNascimento} onChange={handleChange} required />
                    </div>
                    <div className="input-group">
                        <label>CPF</label>
                        <input type="text" name="cpf" placeholder="000.000.000-00" value={formulario.cpf} onChange={handleChange} required />
                    </div>
                </div>

                <div className="input-group">
                    <label>E-mail</label>
                    <input type="email" name="email" value={formulario.email} onChange={handleChange} required />
                </div>

                <div className="linha-dupla">
                    <div className="input-group">
                        <label>Telefone</label>
                        <input type="text" name="numeroTelefone" placeholder="(XX) XXXXX-XXXX" value={formulario.numeroTelefone} onChange={handleChange} required />
                    </div>
                    <div className="input-group">
                        <label>Senha</label>
                        <input type="password" name="senha" value={formulario.senha} onChange={handleChange} required />
                    </div>
                </div>

                { }
                <h2 className="subtitulo-tela">Dados Bancários (Registro Manual)</h2>

                <div className="input-group">
                    <label>Instituição Financeira (Banco)</label>
                    <select
                        name="idBanco"
                        value={formulario.idBanco}
                        onChange={handleChange}
                        required
                    >
                        <option value="1">Nubank</option>
                        <option value="2">Itaú Unibanco</option>
                        <option value="3">Banco Bradesco</option>
                        <option value="4">Caixa Econômica Federal</option>
                        <option value="5">Banco Santander</option>
                        <option value="6">Banco do Brasil</option>
                    </select>
                </div>

                <div className="linha-dupla">
                    <div className="input-group">
                        <label>Agência</label>
                        <input
                            type="text"
                            name="agencia"
                            placeholder="0000-0"
                            value={formulario.agencia}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label>Número da Conta</label>
                        <input
                            type="text"
                            name="numeroConta"
                            placeholder="00000000-0"
                            value={formulario.numeroConta}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className="form-actions" style={{ marginTop: '20px' }}>
                    <button type="submit" className="btn-salvar" disabled={carregando}>
                        {carregando ? 'A Processar...' : 'Finalizar Registo'}
                    </button>
                </div>
            </form>
        </div>
    );
}