import { Link } from "react-router-dom";

import "./BotaoVoltarPainel.css";


function BotaoVoltarPainel() {

    return (

        <div className="menu-voltar-painel">

            <Link
                to="/painel-administrativo"
                className="botao-voltar-painel"
            >
                ← Voltar ao Painel
            </Link>

        </div>

    );

}


export default BotaoVoltarPainel;