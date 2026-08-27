import { useEffect, useState } from "react";
import CadastrarCor from "./CadastrarCor";
import "./CadastrarProduto.css";


function CadastrarProduto({ setOpcaoSelecionada }  ) {

    // ==================================================
    // MARCAS
    // ==================================================

    const [marcas, setMarcas] = useState([]);

    const [carregandoMarcas, setCarregandoMarcas] =
        useState(true);


    // ==================================================
    // DADOS DO PRODUTO
    // ==================================================

    const [nomeProduto, setNomeProduto] =
        useState("");

    const [descricao, setDescricao] =
        useState("");

    const [preco, setPreco] =
        useState("");

    const [idMarca, setIdMarca] =
        useState("");


    // ==================================================
    // CONTROLE
    // ==================================================

    const [carregando, setCarregando] =
        useState(false);

    const [erro, setErro] =
        useState("");

    const [sucesso, setSucesso] =
        useState("");


    // ==================================================
    // CONTROLE DAS TELAS
    // ==================================================

    const [etapa, setEtapa] =
        useState("produto");

    const [animando, setAnimando] =
        useState(false);


    // ==================================================
    // IR PARA CADASTRAR COR
    // ==================================================

    function irParaCadastrarCor() {

        setAnimando(true);


        setTimeout(() => {

            setEtapa("cor");

            setAnimando(false);

        }, 500);

    }


    // ==================================================
    // BUSCAR MARCAS
    // ==================================================

    useEffect(() => {

        async function carregarMarcas() {

            try {

                setCarregandoMarcas(true);

                setErro("");


                // ==================================================
                // TOKEN
                // ==================================================

                const token =
                    localStorage.getItem("token");


                if (!token) {

                    throw new Error(
                        "Usuário não autenticado. Faça login novamente."
                    );

                }


                // ==================================================
                // GET MARCAS
                // ==================================================

                const resposta =
                    await fetch(
                        "https://api-e-commerce-rjeo.onrender.com/marca/listar-marcas",
                        {

                            method: "GET",

                            headers: {

                                "Authorization":
                                    `Bearer ${token}`

                            }

                        }
                    );


                const dados =
                    await resposta.json();


                // ==================================================
                // ERRO HTTP
                // ==================================================

                if (!resposta.ok) {

                    throw new Error(
                        dados.mensagem ||
                        "Erro ao buscar marcas."
                    );

                }


                // ==================================================
                // ERRO DA API
                // ==================================================

                if (!dados.sucesso) {

                    throw new Error(
                        dados.mensagem ||
                        "Não foi possível carregar as marcas."
                    );

                }


                // ==================================================
                // SALVAR MARCAS
                // ==================================================

                setMarcas(
                    dados.marcas || []
                );


            } catch (error) {

                console.error(
                    "Erro ao carregar marcas:",
                    error
                );


                setErro(
                    error.message ||
                    "Erro ao carregar marcas."
                );


            } finally {

                setCarregandoMarcas(false);

            }

        }


        carregarMarcas();

    }, []);


    // ==================================================
    // CADASTRAR PRODUTO
    // ==================================================

    async function handleSubmit(event) {

        event.preventDefault();


        // ==================================================
        // LIMPAR MENSAGENS
        // ==================================================

        setErro("");

        setSucesso("");


        // ==================================================
        // VALIDAÇÕES
        // ==================================================

        if (!nomeProduto.trim()) {

            setErro(
                "Informe o nome do produto."
            );

            return;

        }


        if (!idMarca) {

            setErro(
                "Selecione uma marca."
            );

            return;

        }


        if (
            preco === "" ||
            Number(preco) <= 0
        ) {

            setErro(
                "Informe um preço válido."
            );

            return;

        }


        // ==================================================
        // TOKEN
        // ==================================================

        const token =
            localStorage.getItem("token");


        if (!token) {

            setErro(
                "Usuário não autenticado. Faça login novamente."
            );

            return;

        }


        try {

            setCarregando(true);


            // ==================================================
            // BODY
            // ==================================================

            const body = {

                nome_produto:
                    nomeProduto.trim(),

                descricao:
                    descricao.trim(),

                preco:
                    Number(preco),

                id_marca:
                    Number(idMarca)

            };


            // ==================================================
            // CADASTRAR PRODUTO
            // ==================================================

            const resposta =
                await fetch(
                    "https://api-e-commerce-rjeo.onrender.com/produto/cadastro",
                    {

                        method: "POST",

                        headers: {

                            "Content-Type":
                                "application/json",

                            "Authorization":
                                `Bearer ${token}`

                        },

                        body:
                            JSON.stringify(body)

                    }
                );


            const dados =
                await resposta.json();


            // ==================================================
            // ERRO HTTP
            // ==================================================

            if (!resposta.ok) {

                throw new Error(
                    dados.mensagem ||
                    "Erro ao cadastrar produto."
                );

            }


            // ==================================================
            // ERRO DA API
            // ==================================================

            if (!dados.sucesso) {

                throw new Error(
                    dados.mensagem ||
                    "Não foi possível cadastrar o produto."
                );

            }


            // ==================================================
            // SUCESSO
            // ==================================================

            setSucesso(
                `Cadastro iniciado com sucesso!`
            );


        } catch (error) {

            console.error(
                "Erro ao cadastrar produto:",
                error
            );


            setErro(
                error.message ||
                "Erro ao cadastrar produto."
            );


        } finally {

            setCarregando(false);

        }

    }


    // ==================================================
    // RENDER
    // ==================================================

    return (

        <div className="fluxo-cadastro">


            {/* ==================================================
                TELA CADASTRAR PRODUTO
            ================================================== */}

            {etapa === "produto" && (

                <div
                    className={
                        `cadastrar-produto ${animando
                            ? "saindo-esquerda"
                            : "entrando-direita"
                        }`
                    }
                >


                    {/* ==================================================
                        TÍTULO
                    ================================================== */}

                    <div className="cabecalho-cadastrar-produto">

                        <h2>
                            Cadastrar Produto
                        </h2>

                        <button
                            type="button"
                            className="botao-pular-cadastro"
                            onClick={irParaCadastrarCor}
                            disabled={animando}
                        >
                            Pular →
                        </button>

                    </div>



                    {/* ==================================================
                        ERRO
                    ================================================== */}

                    {erro && (

                        <div className="cadastro-mensagem cadastro-erro">

                            ⚠️ {erro}

                        </div>

                    )}

                    <p className="cadastrar-produto-descricao">
                        Cadastre um novo produto na Style Shoes.
                    </p>


                    {/* ==================================================
                        FORMULÁRIO
                    ================================================== */}

                    <form
                        className="form-cadastrar-produto"
                        onSubmit={handleSubmit}
                    >


                        {/* ==================================================
                            NOME
                        ================================================== */}

                        <div className="campo-produto">

                            <label htmlFor="nome_produto">

                                Nome do produto

                            </label>


                            <input
                                id="nome_produto"
                                type="text"
                                value={nomeProduto}
                                onChange={(event) =>
                                    setNomeProduto(
                                        event.target.value
                                    )
                                }
                                placeholder="Ex.: Nike Airmax"
                                maxLength={150}
                                required
                            />

                        </div>


                        {/* ==================================================
                            DESCRIÇÃO
                        ================================================== */}

                        <div className="campo-produto">

                            <label htmlFor="descricao">

                                Descrição

                            </label>


                            <textarea
                                id="descricao"
                                value={descricao}
                                onChange={(event) =>
                                    setDescricao(
                                        event.target.value
                                    )
                                }
                                placeholder="Descrição do produto"
                                maxLength={500}
                                rows={5}
                            />

                        </div>


                        {/* ==================================================
                            PREÇO
                        ================================================== */}

                        <div className="campo-produto">

                            <label htmlFor="preco">

                                Preço

                            </label>


                            <input
                                id="preco"
                                type="number"
                                value={preco}
                                onChange={(event) =>
                                    setPreco(
                                        event.target.value
                                    )
                                }
                                placeholder="0,00"
                                min="0.01"
                                step="0.01"
                                required
                            />

                        </div>


                        {/* ==================================================
                            MARCA
                        ================================================== */}

                        <div className="campo-produto">

                            <label htmlFor="marca">

                                Marca

                            </label>


                            {carregandoMarcas ? (

                                <select disabled>

                                    <option>

                                        Carregando marcas...

                                    </option>

                                </select>

                            ) : (

                                <select
                                    id="marca"
                                    value={idMarca}
                                    onChange={(event) =>
                                        setIdMarca(
                                            event.target.value
                                        )
                                    }
                                    required
                                >

                                    <option value="">

                                        Selecione uma marca

                                    </option>


                                    {marcas.map((marca) => (

                                        <option
                                            key={marca.id_marca}
                                            value={marca.id_marca}
                                        >

                                            {marca.nome}

                                        </option>

                                    ))}

                                </select>

                            )}

                        </div>


                        {/* ==================================================
                            BOTÃO CADASTRAR PRODUTO
                        ================================================== */}

                        <button
                            type="submit"
                            className="botao-cadastrar-produto"
                            disabled={
                                carregando ||
                                carregandoMarcas
                            }
                        >

                            {carregando
                                ? "Cadastrando..."
                                : "Cadastrar Produto"
                            }

                        </button>


                    </form>


                    {/* ==================================================
    MENSAGEM DE SUCESSO
================================================== */}

                    {sucesso && (

                        <div className="cadastro-mensagem cadastro-sucesso">

                            ✅ {sucesso}

                            <br />

                            Para concluir o cadastro do produto,
                            adicione pelo menos uma cor e as respectivas fotos.

                        </div>

                    )}


                    {/* ==================================================
    BOTÃO CADASTRAR COR
================================================== */}

                    <button
                        type="button"
                        className="botao-cadastrar-cor"
                        onClick={irParaCadastrarCor}
                        disabled={animando}
                    >

                        Cadastrar Cores e Fotos

                    </button>


                </div>

            )}


            {/* ==================================================
                TELA CADASTRAR COR
            ================================================== */}

            {etapa === "cor" && (

                <div className="tela-cadastrar-cor">

                    <CadastrarCor 
                        onVoltar={() => setEtapa("produto")} 
                        setOpcaoSelecionada={setOpcaoSelecionada}
                    />

                </div>

            )}


        </div>

    );

}


export default CadastrarProduto;