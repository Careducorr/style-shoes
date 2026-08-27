import { useState } from "react";
import "./EditarMarca.css";
import BotaoVoltar from "./BotaoVoltar";

function EditarMarca({ setOpcaoSelecionada }) {

    // ==================================================
    // ESTADOS
    // ==================================================

    const [marcas, setMarcas] = useState([]);

    const [marcaSelecionada, setMarcaSelecionada] =
        useState(null);

    const [novoNome, setNovoNome] =
        useState("");

    const [mostrarMarcas, setMostrarMarcas] =
        useState(false);

    const [carregando, setCarregando] =
        useState(false);

    const [salvando, setSalvando] =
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
                        "Authorization": `Bearer ${token}`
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

        setNovoNome(marca.nome);

        setMostrarMarcas(false);

        setErro(null);

        setMensagem(null);

    }


    // ==================================================
    // EDITAR MARCA
    // ==================================================

    async function editarMarca(event) {

        event.preventDefault();


        // ================================================
        // VALIDAÇÕES
        // ================================================

        if (!marcaSelecionada) {

            setErro(
                "Selecione uma marca para editar."
            );

            return;

        }


        if (!novoNome.trim()) {

            setErro(
                "Digite o novo nome da marca."
            );

            return;

        }


        if (
            novoNome.trim() ===
            marcaSelecionada.nome
        ) {

            setErro(
                "Digite um nome diferente do atual."
            );

            return;

        }


        try {

            setSalvando(true);

            setErro(null);

            setMensagem(null);


            const token =
                localStorage.getItem("token");


            if (!token) {

                setErro(
                    "Usuário não autenticado."
                );

                return;

            }


            // ==============================================
            // PATCH
            // ==============================================

            const resposta = await fetch(
                `https://api-e-commerce-rjeo.onrender.com/marca/editar/${marcaSelecionada.id_marca}`,
                {
                    method: "PATCH",

                    headers: {
                        "Content-Type": "application/json",

                        "Authorization":
                            `Bearer ${token}`
                    },

                    body: JSON.stringify({
                        nome: novoNome.trim()
                    })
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
                "Marca editada com sucesso."
            );


            // Atualiza a marca na lista local
            setMarcas((marcasAnteriores) =>
                marcasAnteriores.map((marca) =>
                    marca.id_marca ===
                        marcaSelecionada.id_marca
                        ? {
                            ...marca,
                            nome: novoNome.trim()
                        }
                        : marca
                )
            );


            // Atualiza a marca selecionada
            setMarcaSelecionada({
                ...marcaSelecionada,
                nome: novoNome.trim()
            });


            setNovoNome("");


        } catch (erro) {

            console.error(
                "Erro ao editar marca:",
                erro
            );


            setErro(
                erro.message ||
                "Não foi possível editar a marca."
            );


        } finally {

            setSalvando(false);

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

        <>
        <section className="editar-marca">

            <h2>
                Editar Marca
            </h2>


            <p className="editar-marca-descricao">
                Selecione uma marca cadastrada e informe
                o novo nome.
            </p>


            {/* ============================================
          SELEÇÃO DA MARCA
      ============================================ */}

            <div className="editar-marca-selecao">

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
            LISTA DE MARCAS
        ========================================== */}

                {mostrarMarcas && (

                    <div className="lista-marcas-editar">

                        {marcas.length === 0 ? (

                            <p>
                                Nenhuma marca cadastrada.
                            </p>

                        ) : (

                            marcas.map((marca) => (

                                <button
                                    type="button"
                                    key={marca.id_marca}
                                    className="marca-item-editar"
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

                <form
                    className="form-editar-marca"
                    onSubmit={editarMarca}
                >

                    <label htmlFor="novoNome">
                        Novo nome da marca
                    </label>


                    <input
                        id="novoNome"
                        type="text"
                        value={novoNome}
                        onChange={(event) =>
                            setNovoNome(event.target.value)
                        }
                        placeholder="Digite o novo nome"
                        maxLength="60"
                        disabled={salvando}
                    />


                    {/* ========================================
              MENSAGEM DE ERRO
          ======================================== */}

                    {erro && (

                        <div className="editar-marca-message error">

                            <strong>
                                ⚠
                            </strong>

                            {erro}

                        </div>

                    )}


                    {/* ========================================
              MENSAGEM DE SUCESSO
          ======================================== */}

                    {mensagem && (

                        <div className="editar-marca-message success">

                            <strong>
                                ✓
                            </strong>

                            {mensagem}

                        </div>

                    )}


                    {/* ========================================
              BOTÃO SALVAR
          ======================================== */}

                    <button
                        type="submit"
                        className="botao-editar-marca"
                        disabled={salvando}
                    >

                        {salvando
                            ? "Salvando..."
                            : "Salvar alterações"
                        }

                    </button>

                </form>

            )}


            {/* ============================================
          ERRO AO BUSCAR MARCAS
      ============================================ */}

            {erro && !marcaSelecionada && (

                <div className="editar-marca-message error">

                    <strong>
                        ⚠
                    </strong>

                    {erro}

                </div>

            )}



        </section>


</>
    );

}

export default EditarMarca;