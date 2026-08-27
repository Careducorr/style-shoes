import { useNavigate } from "react-router-dom";
import "./EmDesenvolvimento.css";

function EmDesenvolvimento() {

    const navigate = useNavigate();

    function voltarProdutos() {

        navigate("/produtos");

    }

    return (

        <div className="em-desenvolvimento">

            <h2>
                Em desenvolvimento
            </h2>

            <p>
                A página estará disponível em breve.
            </p>

            <img
                src="https://i.pinimg.com/originals/45/f1/55/45f155a90c1e96e7ee38ae3655ed0b4a.gif"
                alt="Funcionalidade em desenvolvimento"
            />

            <button
                type="button"
                onClick={voltarProdutos}
            >
                Voltar para produtos
            </button>

        </div>

    );

}

export default EmDesenvolvimento;