import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import { Login } from './components/Login';
import { Erro404 } from './components/Erro404';
import { DefaultLayout } from './components/DefaultLayout';
import { ResumoFinanceiro } from './components/ResumoFinanceiro';
import { Recebimentos } from './components/Recebimentos';
import { Despesas } from './components/Despesas';
import { Investimentos } from './components/Investimentos';
import { Compartilhamento } from './components/Compartilhamento';
import { Metas } from './components/Metas';
import { Cadastro } from './components/Cadastro';
import { Configuracoes } from './components/Configuracoes';
import { Formulario } from './components/Formulario';
import { EditarMeta } from './components/EditarMeta';
import { EditarDespesa } from './components/EditarDespesa';
import { EditarInvestimento } from './components/EditarInvestimentos';
import { NovoCompartilhamento } from './components/NovoCompartilhamento';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        { }
        <Route path="/" element={<Login />} />
        <Route path="/app" element={<DefaultLayout />}>
          <Route index element={<Navigate to="/app/resumo" replace />} />

          { }
          <Route path="resumo" element={<ResumoFinanceiro />} />
          <Route path="recebimentos" element={<Recebimentos />} />
          <Route path="despesas" element={<Despesas />} />
          <Route path="investimentos" element={<Investimentos />} />
          <Route path="compartilhamento" element={<Compartilhamento />} />
          <Route path="metas" element={<Metas />} />
          <Route path="cadastro" element={<Cadastro />} />
          <Route path="configuracoes" element={<Configuracoes />} />
          <Route path="novo-lancamento" element={<Formulario />} />
          <Route path="editar-lancamento/:id" element={<Formulario />} />
          <Route path="editar-meta/:id" element={<EditarMeta />} />
          <Route path="editar-despesa/:id" element={<EditarDespesa />} />
          <Route path="editar-investimento/:id" element={<EditarInvestimento />} />
          <Route path="novo-compartilhamento" element={<NovoCompartilhamento />} />
          <Route path="editar-compartilhamento/:id" element={<NovoCompartilhamento />} />
        </Route>

        { }
        <Route path="*" element={<Erro404 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;