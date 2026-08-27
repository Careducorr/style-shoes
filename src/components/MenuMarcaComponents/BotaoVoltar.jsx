import "./BotaoVoltar.css";

function BotaoVoltar({ setOpcaoSelecionada }) {

    function voltar() {

        // Limpa a opção selecionada
        setOpcaoSelecionada(null);

        // Volta para o topo da página
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

    return (

        <button
            type="button"
            className="botao-voltar"
            onClick={voltar}
        >
            ⬆️ Fechar
        </button>

    );

}

export default BotaoVoltar;