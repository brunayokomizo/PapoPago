import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { criarTransacao, atualizarTransacao, obterTransacaoPorId } from '../services/transacaoService';
import './Formulario.css';

export function Formulario() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = !!id;
    const [carregando, setCarregando] = useState(false);
    
    // ESTADO INICIAL: Vazio, mas preparado para receber os dados do banco
    const [formulario, setFormulario] = useState({ 
        nome: '', 
        valor: '', 
        data: '', 
        tipo: 'Receita' 
    });

    useEffect(() => {
        if (isEditMode) {
            obterTransacaoPorId(id).then(res => {
                const t = res.data;
                // Mapeamento inverso para o select
                const idToTipo = { 20: 'Receita', 21: 'Despesa', 22: 'Investimento' };
                
                // A MÁGICA ACONTECE AQUI: Preenche o formulário com os dados existentes
                setFormulario({
                    nome: t.descricao || '',
                    valor: t.valor ? t.valor.toString().replace('.', ',') : '',
                    data: t.data || '',
                    tipo: idToTipo[t.categoria?.id] || 'Receita'
                });
            });
        }
    }, [id, isEditMode]);

    const handleSalvar = async (e) => {
        e.preventDefault();
        setCarregando(true);
        try {
            const idCategoriaMap = { 'Receita': 20, 'Despesa': 21, 'Investimento': 22 };
            const valorFormatado = formulario.valor.toString().replace(',', '.');

            const dados = {
                descricao: formulario.nome, // O usuário altera só o que quiser aqui
                valor: parseFloat(valorFormatado),
                data: formulario.data,
                origem: 'MANUAL',
                idUsuario: 7,
                idCategoria: idCategoriaMap[formulario.tipo],
                idConta: 1,
            };

            if (isEditMode) {
                await atualizarTransacao(id, dados);
                alert("Alterações salvas!");
            } else {
                await criarTransacao(dados);
                alert("Novo lançamento gravado!");
            }

            const rotasPorTipo = { 'Receita': '/app/recebimentos', 'Despesa': '/app/despesas', 'Investimento': '/app/investimentos' };
            navigate(rotasPorTipo[formulario.tipo] || '/app/resumo');

        } catch (error) {
            console.error(error);
            alert("Erro ao salvar.");
        } finally {
            setCarregando(false);
        }
    };

    return (
        <div className="tela-formulario">
            <header className="header-formulario">
                <button className="btn-voltar" onClick={() => navigate(-1)} type="button">
                    <ArrowLeft size={24} />
                </button>
                <h1>{isEditMode ? 'Editar Transação' : 'Novo Lançamento'}</h1>
            </header>

            <form className="card-formulario" onSubmit={handleSalvar}>
                <div className="input-group">
                    <label>Descrição do Lançamento</label>
                    <input 
                        type="text" 
                        value={formulario.nome} 
                        onChange={e => setFormulario({...formulario, nome: e.target.value})} 
                        required 
                    />
                </div>

                <div className="input-row">
                    <div className="input-group">
                        <label>Valor (R$)</label>
                        <input 
                            type="text" 
                            value={formulario.valor} 
                            onChange={e => setFormulario({...formulario, valor: e.target.value})} 
                            required 
                        />
                    </div>
                    <div className="input-group">
                        <label>Data</label>
                        <input 
                            type="text" 
                            value={formulario.data} 
                            onChange={e => setFormulario({...formulario, data: e.target.value})} 
                            required 
                        />
                    </div>
                </div>

                <div className="input-group">
                    <label>Tipo</label>
                    <select 
                        value={formulario.tipo} 
                        onChange={e => setFormulario({...formulario, tipo: e.target.value})}
                    >
                        <option value="Receita">Receita</option>
                        <option value="Despesa">Despesa</option>
                        <option value="Investimento">Investimento</option>
                    </select>
                </div>

                <button type="submit" className="btn-salvar" disabled={carregando}>
                    <Save size={20} />
                    {isEditMode ? 'Salvar Alterações' : 'Salvar Transação'}
                </button>
            </form>
        </div>
    );
}