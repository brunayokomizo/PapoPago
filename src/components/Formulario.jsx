import { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import './Formulario.css';

export function Formulario() {
    const location = useLocation();
    const navigate = useNavigate();
    const { id } = useParams();

    const dadosParaEditar = location.state?.dados;

    const [form, setForm] = useState({
        nome: '',
        tipo: '',
        valor: '',
        data: ''
    });

    useEffect(() => {
        if (id && dadosParaEditar) {
            setForm({
                nome: dadosParaEditar.nome || '',
                tipo: dadosParaEditar.tipo || '',
                valor: dadosParaEditar.valor || '',
                data: dadosParaEditar.data || ''
            });
        } else if (!id) {
            setForm({
                nome: '',
                tipo: '',
                valor: '',
                data: ''
            });
        }
    }, [id, dadosParaEditar]);

    const handleSalvar = (e) => {
        e.preventDefault();

        if (id) {
            console.log(`A salvar alterações do lançamento ID ${id}:`, form);
        } else {
            console.log("A criar um novo lançamento:", form);
        }

        navigate('/app/recebimentos');
    };

    return (
        <div className="tela-formulario-container">

            <header className="formulario-header">
                <button type="button" className="btn-voltar" onClick={() => navigate(-1)}>
                    <ArrowLeft
                        size={24}
                        color="#ffffff"
                        strokeWidth={2.5}
                        style={{ stroke: '#ffffff', minWidth: '24px', display: 'block' }}
                    />
                </button>
                <h1 className="titulo-formulario">
                    {id ? 'Editar Lançamento' : 'Novo Lançamento'}
                </h1>
            </header>

            <form className="formulario-box" onSubmit={handleSalvar}>

                <div className="form-group">
                    <label>Nome / Descrição</label>
                    <input
                        type="text"
                        value={form.nome}
                        onChange={(e) => setForm({ ...form, nome: e.target.value })}
                        required
                    />
                </div>

                { }
                <div className="form-group">
                    <label>Tipo / Categoria</label>
                    <select
                        value={form.tipo}
                        onChange={(e) => setForm({ ...form, tipo: e.target.value })}
                        required
                    >
                        <option value="" disabled hidden>Selecione uma opção</option>
                        <option value="Recebimento">Recebimento</option>
                        <option value="Despesa">Despesa</option>
                        <option value="Investimento">Investimento</option>
                    </select>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Valor (R$)</label>
                        <input
                            type="text"
                            value={form.valor}
                            onChange={(e) => setForm({ ...form, valor: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Data</label>
                        <input
                            type="text"
                            placeholder="Ex: 05/03/2026"
                            value={form.data}
                            onChange={(e) => setForm({ ...form, data: e.target.value })}
                            required
                        />
                    </div>
                </div>

                <button type="submit" className="btn-salvar-form">
                    <Save size={20} color="#161616" />
                    {id ? 'Salvar Alterações' : 'Criar Lançamento'}
                </button>
            </form>
        </div>
    );
}