import { useState } from "react";
import "./DeletarMarca.css";
import BotaoVoltar from "./BotaoVoltar";

function DeletarMarca({ setOpcaoSelecionada }) {

    // ==================================================
    // ESTADOS
    // ==================================================

    const [marcas, setMarcas] = useState([]);

    const [marcaSelecionada, setMarcaSelecionada] =
        useState(null);

    const [mostrarMarcas, setMostrarMarcas] =
        useState(false);

    const [mostrarConfirmacao, setMostrarConfirmacao] =
        useState(false);

    const [carregando, setCarregando] =
        useState(false);

    const [deletando, setDeletando] =
        useState(false);

    const [erro, setErro] =
        useState(null);

    const [mensagem, setMensagem] =
        useState(null);


    // ==================================================
    // BUSCAR MARCAS
    // ==================================================

    async function buscarMarcas() {

        try {

            setCarregando(true);

            setErro(null);

            const token =
                localStorage.getItem("token");


            if (!token) {

                setErro(
                    "Usuário não autenticado."
                );

                return;

            }


            const resposta = await fetch(
                "https://api-e-commerce-rjeo.onrender.com/marca/listar-marcas",
                {
                    method: "GET",

                    headers: {
                        "Authorization":
                            `Bearer ${token}`
                    }
                }
            );


            if (!resposta.ok) {

                throw new Error(
                    `Erro HTTP: ${resposta.status}`
                );

            }


            const dados =
                await resposta.json();


            if (!dados.sucesso) {

                throw new Error(
                    dados.mensagem ||
                    "Não foi possível carregar as marcas."
                );

            }


            setMarcas(
                Array.isArray(dados.marcas)
                    ? dados.marcas
                    : []
            );


            setMostrarMarcas(true);


        } catch (erro) {

            console.error(
                "Erro ao buscar marcas:",
                erro
            );


            setErro(
                "Não foi possível carregar as marcas."
            );


        } finally {

            setCarregando(false);

        }

    }


    // ==================================================
    // SELECIONAR MARCA
    // ==================================================

    function selecionarMarca(marca) {

        setMarcaSelecionada(marca);

        setMostrarMarcas(false);

        setErro(null);

        setMensagem(null);

    }


    // ==================================================
    // ABRIR CONFIRMAÇÃO
    // ==================================================

    function confirmarDelecao() {

        if (!marcaSelecionada) {

            setErro(
                "Selecione uma marca para deletar."
            );

            return;

        }


        setMostrarConfirmacao(true);

    }


    // ==================================================
    // CANCELAR DELEÇÃO
    // ==================================================

    function cancelarDelecao() {

        setMostrarConfirmacao(false);

    }


    // ==================================================
    // DELETAR MARCA
    // ==================================================

    async function deletarMarca() {

        try {

            setDeletando(true);

            setErro(null);

            setMensagem(null);


            const token =
                localStorage.getItem("token");


            if (!token) {

                setErro(
                    "Usuário não autenticado."
                );

                setMostrarConfirmacao(false);

                return;

            }


            const resposta = await fetch(
                `https://api-e-commerce-rjeo.onrender.com/marca/delete/${marcaSelecionada.id_marca}`,
                {
                    method: "DELETE",

                    headers: {
                        "Authorization":
                            `Bearer ${token}`
                    }
                }
            );


            const dados =
                await resposta.json();


            if (!resposta.ok) {

                throw new Error(
                    dados.mensagem ||
                    `Erro HTTP: ${resposta.status}`
                );

            }


            // ==============================================
            // SUCESSO
            // ==============================================

            setMensagem(
                dados.mensagem ||
                "Marca deletada com sucesso."
            );


            // Remove a marca da lista local
            setMarcas((marcasAnteriores) =>
                marcasAnteriores.filter(
                    (marca) =>
                        marca.id_marca !==
                        marcaSelecionada.id_marca
                )
            );


            setMarcaSelecionada(null);

            setMostrarConfirmacao(false);


        } catch (erro) {

            console.error(
                "Erro ao deletar marca:",
                erro
            );


            setErro(
                erro.message ||
                "Não foi possível deletar a marca."
            );


            setMostrarConfirmacao(false);


        } finally {

            setDeletando(false);

        }

    }


    // ==================================================
    // VOLTAR
    // ==================================================

    function voltar() {

        setOpcaoSelecionada(null);

    }


    // ==================================================
    // RENDER
    // ==================================================

    return (

        <section className="deletar-marca">

            <h2>
                Deletar Marca
            </h2>


            <p className="deletar-marca-descricao">
                Selecione uma marca para remover do sistema.
            </p>


            {/* ============================================
          SELEÇÃO DA MARCA
      ============================================ */}

            <div className="deletar-marca-selecao">

                <button
                    type="button"
                    className="botao-selecionar-marca"
                    onClick={buscarMarcas}
                    disabled={carregando}
                >

                    {carregando
                        ? "Carregando marcas..."
                        : marcaSelecionada
                            ? marcaSelecionada.nome
                            : "Selecione uma marca"
                    }

                </button>


                {/* ==========================================
            LISTA
        ========================================== */}

                {mostrarMarcas && (

                    <div className="lista-marcas-deletar">

                        {marcas.length === 0 ? (

                            <p>
                                Nenhuma marca cadastrada.
                            </p>

                        ) : (

                            marcas.map((marca) => (

                                <button
                                    type="button"
                                    key={marca.id_marca}
                                    className="marca-item-deletar"
                                    onClick={() =>
                                        selecionarMarca(marca)
                                    }
                                >

                                    <span>
                                        {marca.nome}
                                    </span>

                                    <span>
                                        ID: {marca.id_marca}
                                    </span>

                                </button>

                            ))

                        )}

                    </div>

                )}

            </div>


            {/* ============================================
          MARCA SELECIONADA
      ============================================ */}

            {marcaSelecionada && (

                <div className="marca-selecionada">

                    <p>
                        Marca selecionada:
                    </p>

                    <strong>
                        {marcaSelecionada.nome}
                    </strong>


                    <button
                        type="button"
                        className="botao-deletar-marca"
                        onClick={confirmarDelecao}
                        disabled={deletando}
                    >

                        🗑️ Deletar Marca

                    </button>

                </div>

            )}


            {/* ============================================
          MENSAGEM
      ============================================ */}

            {mensagem && (

                <div className="deletar-marca-message success">

                    <strong>
                        ✓
                    </strong>

                    {mensagem}

                </div>

            )}


            {/* ============================================
          ERRO
      ============================================ */}

            {erro && (

                <div className="deletar-marca-message error">

                    <strong>
                        ⚠
                    </strong>

                    {erro}

                </div>

            )}



            {/* ============================================
          MODAL DE CONFIRMAÇÃO
      ============================================ */}

            {mostrarConfirmacao && (

                <div className="modal-overlay">

                    <div className="modal-confirmacao">

                        <div className="modal-icone">
                            ⚠️
                        </div>


                        <h3>
                            Confirmar exclusão
                        </h3>


                        <p>
                            Você está prestes a excluir a marca:
                        </p>


                        <strong className="modal-marca-nome">
                            {marcaSelecionada.nome}
                        </strong>


                        <p className="modal-aviso">

                            Esta ação só poderá ser executada caso a <br />
                            <strong>
                                {" "}Marca não tenha produtos vinculados.
                            </strong>

                            <br />

                            Essa ação não poderá ser desfeita.

                        </p>


                        <div className="modal-botoes">

                            <button
                                type="button"
                                className="botao-cancelar"
                                onClick={cancelarDelecao}
                                disabled={deletando}
                            >

                                Cancelar

                            </button>


                            <button
                                type="button"
                                className="botao-confirmar-delecao"
                                onClick={deletarMarca}
                                disabled={deletando}
                            >

                                {deletando
                                    ? "Excluindo..."
                                    : "Sim, excluir"
                                }

                            </button>

                        </div>

                    </div>

                </div>

            )}

        </section>

    );

}

export default DeletarMarca;