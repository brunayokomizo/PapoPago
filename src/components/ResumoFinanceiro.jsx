import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import './ResumoFinanceiro.css';

export function ResumoFinanceiro() {
    const navigate = useNavigate();

    const [pizzaIndividual] = useState([
        { name: 'Receitas', value: 2900, color: '#a1f52c' },
        { name: 'Despesas', value: 650, color: '#ff4d4d' },
        { name: 'Investimentos', value: 180, color: '#f5a623' }
    ]);

    const [pizzaConjunto] = useState([
        { name: 'Receitas Totais', value: 5800, color: '#a1f52c' },
        { name: 'Despesas Totais', value: 1400, color: '#ff4d4d' },
        { name: 'Invest. Totais', value: 600, color: '#f5a623' }
    ]);

    const [dataBarras] = useState([
        { name: 'Jan', valor: 1500 },
        { name: 'Fev', valor: 2200 },
        { name: 'Mar', valor: 2900 }
    ]);

    const [listaDeMetas] = useState([
        { id: 1, name: "Carro", progresso: 95 },
        { id: 2, name: "Casa", progresso: 5 },
        { id: 3, name: "Viagem", progresso: 5 }
    ]);

    return (
        <div className="tela-resumo">

            { }
            <header className="header-padrao">
                <h1 className="titulo-tela" style={{ color: '#a1f52c' }}>Resumo Financeiro</h1>
                <button
                    className="btn-adicionar-padrao"
                    onClick={() => navigate('/app/novo-lancamento')}
                    title="Adicionar Lançamento"
                >
                    <Plus size={24} color="#161616" />
                </button>
            </header>

            { }
            <div className="cards-resumo-container">
                <div className="card-info recebido">
                    <span>RECEBIDO (MÊS)</span>
                    <h2>R$ 2.900,00</h2>
                </div>
                <div className="card-info retirada">
                    <span>RETIRADA (MÊS)</span>
                    <h2>R$ 650,00</h2>
                </div>
                <div className="card-info patrimonio">
                    <span>PATRIMÔNIO</span>
                    <h2>R$ 180,00</h2>
                </div>
            </div>

            { }
            <div className="metas-box">
                <h3>Metas</h3>
                <div className="lista-metas-resumo">
                    {listaDeMetas.map((meta) => (
                        <div key={meta.id} className="meta-item-resumo">
                            <span className="meta-label-resumo">{meta.name}</span>
                            <div className="progress-container-resumo">
                                <div className="progress-fill-resumo" style={{ width: `${meta.progresso}%` }}></div>
                            </div>
                            <span className="meta-percentage-resumo">{meta.progresso}%</span>
                        </div>
                    ))}
                </div>
            </div>

            { }
            <div className="charts-container">

                { }
                <div className="chart-card">
                    <h4>Visão Individual</h4>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={pizzaIndividual} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={5} dataKey="value">
                                    {pizzaIndividual.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                                </Pie>
                                <Tooltip formatter={(value) => `R$ ${value},00`} contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333' }} itemStyle={{ color: '#fff' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="legenda-resumo">
                        {pizzaIndividual.map((item, index) => (
                            <div key={index} className="legenda-item-resumo">
                                <div className="bolinha-resumo" style={{ backgroundColor: item.color }}></div>
                                <span>{item.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                { }
                <div className="chart-card">
                    <h4>Visão Conjunta (Compartilhado)</h4>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={pizzaConjunto} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={5} dataKey="value">
                                    {pizzaConjunto.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                                </Pie>
                                <Tooltip formatter={(value) => `R$ ${value},00`} contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333' }} itemStyle={{ color: '#fff' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="legenda-resumo">
                        {pizzaConjunto.map((item, index) => (
                            <div key={index} className="legenda-item-resumo">
                                <div className="bolinha-resumo" style={{ backgroundColor: item.color }}></div>
                                <span>{item.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                { }
                <div className="chart-card full-width">
                    <h4>Evolução de Receitas</h4>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dataBarras}>
                                <XAxis dataKey="name" stroke="#a0a0a0" fontSize={12} tickLine={false} />
                                <YAxis stroke="#a0a0a0" fontSize={12} tickLine={false} />
                                <Tooltip formatter={(value) => `R$ ${value},00`} cursor={{ fill: '#333', opacity: 0.4 }} contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333' }} itemStyle={{ color: '#a1f52c' }} />
                                <Bar dataKey="valor" fill="#a1f52c" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>

        </div>
    );
}