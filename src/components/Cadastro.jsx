import './Cadastro.css';

export function Cadastro() {
    return (
        <div className="tela-cadastro">
            <h1 className="titulo-tela">Cadastro</h1>

            <form className="formulario">
                { }
                <div className="input-group">
                    <label>Nome Completo</label>
                    <input type="text" />
                </div>

                { }
                <div className="linha-dupla">
                    <div className="input-group">
                        <label>Data de Nascimento</label>
                        <input type="text" placeholder="  /  /  " />
                    </div>
                    <div className="input-group">
                        <label>CPF</label>
                        <input type="text" />
                    </div>
                </div>

                { }
                <div className="input-group">
                    <label>E-mail</label>
                    <input type="email" />
                </div>

                { }
                <div className="input-group meio-width">
                    <label>Telefone</label>
                    <input type="text" placeholder="(  ) " />
                </div>

                { }
                <div className="form-actions">
                    <button type="button" className="btn-salvar">Salvar</button>
                </div>
            </form>
        </div>
    );
}