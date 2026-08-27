import { useState } from "react";
import "./CadastrarMarca.css";
import BotaoVoltar from "./BotaoVoltar";

function CadastrarMarca({ setOpcaoSelecionada }) {

    const [nome, setNome] = useState("");

    const [carregando, setCarregando] = useState(false);

    const [mensagem, setMensagem] = useState("");

    const [erro, setErro] = useState("");


    // ==================================================
    // CADASTRAR MARCA
    // ==================================================

    async function cadastrarMarca(event) {

        event.preventDefault();

        setMensagem("");
        setErro("");


        if (!nome.trim()) {

            setErro("Digite o nome da marca.");

            return;

        }


        try {

            setCarregando(true);


            const token =
                localStorage.getItem("token");


            if (!token) {

                setErro("Usuário não autenticado.");

                return;

            }


            const resposta = await fetch(
                "https://api-e-commerce-rjeo.onrender.com/marca/cadastro",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",

                        "Authorization": `Bearer ${token}`
                    },

                    body: JSON.stringify({
                        nome: nome.trim()
                    })
                }
            );


            const dados = await resposta.json();


            if (!resposta.ok || !dados.sucesso) {

                throw new Error(
                    dados.mensagem ||
                    "Não foi possível cadastrar a marca."
                );

            }


            setMensagem(
                `${dados.mensagem}. ID da marca: ${dados.id_marca}`
            );


            setNome("");


        } catch (erro) {

            console.error(
                "Erro ao cadastrar marca:",
                erro
            );


            setErro(
                erro.message ||
                "Erro ao cadastrar marca."
            );


        } finally {

            setCarregando(false);

        }

    }


    return (

        <main className="cadastrar-marca-container">

            <section className="cadastrar-marca-card">

                <h1>
                    Cadastrar Marca
                </h1>


                <form
                    className="formulario-marca"
                    onSubmit={cadastrarMarca}
                >

                    <div className="campo-marca">

                        <label htmlFor="nome">
                            Nome da marca
                        </label>

                        <input
                            id="nome"
                            type="text"
                            value={nome}
                            onChange={(event) =>
                                setNome(event.target.value)
                            }
                            placeholder="Digite o nome da marca"
                            maxLength={60}
                        />

                    </div>


                    <button
                        type="submit"
                        disabled={carregando}
                    >

                        {carregando
                            ? "Cadastrando..."
                            : "Cadastrar Marca"
                        }

                    </button>

                </form>


                {mensagem && (

                    <div className="marca-message success">

                        <strong>✓</strong>

                        <span>
                            {mensagem}
                        </span>

                    </div>

                )}


                {erro && (

                    <div className="marca-message error">

                        <strong>!</strong>

                        <span>
                            {erro}
                        </span>

                    </div>

                )}


            </section>

        </main>

    );

}

export default CadastrarMarca;