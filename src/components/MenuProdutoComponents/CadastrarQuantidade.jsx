import { useEffect, useState } from "react";
import "./CadastrarQuantidade.css";

function CadastrarQuantidade({ onVoltar, onConferirEstoque }) {

    // ==================================================
    // PRODUTOS SEM VARIAÇÃO
    // ==================================================

    const [produtos, setProdutos] = useState([]);

    const [produtosCompletos, setProdutosCompletos] =
        useState([]);

    const [idProdutoSelecionado, setIdProdutoSelecionado] =
        useState("");

    const [produtoSelecionado, setProdutoSelecionado] =
        useState(null);

    const [carregandoProdutos, setCarregandoProdutos] =
        useState(false);


    // ==================================================
    // CORES
    // ==================================================

    const [cores, setCores] = useState([]);

    const [idCorSelecionada, setIdCorSelecionada] =
        useState("");


    // ==================================================
    // TAMANHOS
    // ==================================================

    const tamanhosDisponiveis = [
        36,
        37,
        38,
        39,
        40,
        41,
        42,
        43,
        44,
        45
    ];

    const [tamanhosSelecionados, setTamanhosSelecionados] =
        useState([]);


    // ==================================================
    // QUANTIDADES
    // ==================================================

    const [quantidades, setQuantidades] =
        useState({});


    // ==================================================
    // CONTROLE
    // ==================================================

    const [erro, setErro] =
        useState("");

    const [mensagemSucesso, setMensagemSucesso] =
        useState("");

    const [carregandoCadastro, setCarregandoCadastro] =
        useState(false);


    // ==================================================
    // BUSCAR PRODUTOS
    // ==================================================

    useEffect(() => {

        async function carregarProdutos() {

            try {

                setCarregandoProdutos(true);
                setErro("");

                const token =
                    localStorage.getItem("token");

                if (!token) {

                    throw new Error(
                        "Usuário não autenticado. Faça login novamente."
                    );

                }

                const resposta = await fetch(
                    "https://api-e-commerce-rjeo.onrender.com/produto/sem-variacao",
                    {
                        method: "GET",

                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );

                const dados =
                    await resposta.json();

                if (!resposta.ok) {

                    throw new Error(
                        dados.mensagem ||
                        "Erro ao buscar produtos sem variação."
                    );

                }

                if (!dados.sucesso) {

                    throw new Error(
                        dados.mensagem ||
                        "Não foi possível carregar os produtos."
                    );

                }

                const produtosRecebidos =
                    dados.produtos || [];


                // ==================================================
                // GUARDAR LISTA COMPLETA
                // ==================================================

                setProdutosCompletos(
                    produtosRecebidos
                );


                // ==================================================
                // DISTINCT DOS PRODUTOS
                // ==================================================

                const produtosUnicos =
                    Array.from(
                        new Map(
                            produtosRecebidos.map(
                                (produto) => [
                                    produto.id_produto,
                                    produto
                                ]
                            )
                        ).values()
                    );


                setProdutos(
                    produtosUnicos
                );


            } catch (error) {

                console.error(
                    "Erro ao carregar produtos:",
                    error
                );

                setErro(
                    error.message ||
                    "Erro ao carregar produtos."
                );

            } finally {

                setCarregandoProdutos(false);

            }

        }


        carregarProdutos();

    }, []);


    // ==================================================
    // SELECIONAR PRODUTO
    // ==================================================

    function handleSelecionarProduto(event) {

        const novoIdProduto =
            event.target.value;


        setIdProdutoSelecionado(
            novoIdProduto
        );


        const produto =
            produtos.find(
                (item) =>
                    String(item.id_produto) ===
                    String(novoIdProduto)
            );


        setProdutoSelecionado(
            produto || null
        );


        // ==================================================
        // LIMPAR CAMPOS
        // ==================================================

        setIdCorSelecionada("");

        setTamanhosSelecionados([]);

        setQuantidades({});

        setMensagemSucesso("");

        setErro("");


        // ==================================================
        // BUSCAR CORES DO PRODUTO
        // ==================================================

        if (!novoIdProduto) {

            setCores([]);

            return;

        }


        const coresDoProduto =
            produtosCompletos.filter(
                (item) =>
                    String(item.id_produto) ===
                    String(novoIdProduto)
            );


        // ==================================================
        // DISTINCT DAS CORES
        // ==================================================

        const coresUnicas =
            Array.from(
                new Map(
                    coresDoProduto.map(
                        (cor) => [
                            cor.id_cor,
                            cor
                        ]
                    )
                ).values()
            );


        setCores(
            coresUnicas
        );

    }


    // ==================================================
    // SELECIONAR COR
    // ==================================================

    function handleSelecionarCor(event) {

        const novoIdCor =
            event.target.value;


        setIdCorSelecionada(
            novoIdCor
        );


        // ==================================================
        // LIMPAR TAMANHOS
        // ==================================================

        setTamanhosSelecionados([]);

        setQuantidades({});

        setMensagemSucesso("");

        setErro("");

    }


    // ==================================================
    // SELECIONAR TAMANHO
    // ==================================================

    function handleSelecionarTamanho(tamanho) {

        setTamanhosSelecionados(
            (anteriores) => {

                // ==================================================
                // DESMARCAR
                // ==================================================

                if (
                    anteriores.includes(tamanho)
                ) {

                    const novosTamanhos =
                        anteriores.filter(
                            (item) =>
                                item !== tamanho
                        );


                    setQuantidades(
                        (anterioresQuantidades) => {

                            const novasQuantidades = {
                                ...anterioresQuantidades
                            };


                            delete novasQuantidades[
                                tamanho
                            ];


                            return novasQuantidades;

                        }
                    );


                    return novosTamanhos;

                }


                // ==================================================
                // MARCAR
                // ==================================================

                return [
                    ...anteriores,
                    tamanho
                ];

            }
        );


        setMensagemSucesso("");

        setErro("");

    }


    // ==================================================
    // ALTERAR QUANTIDADE
    // ==================================================

    function handleAlterarQuantidade(
        tamanho,
        valor
    ) {

        setQuantidades(
            (anteriores) => ({

                ...anteriores,

                [tamanho]:
                    valor

            })
        );


        setMensagemSucesso("");

        setErro("");

    }


    // ==================================================
    // FINALIZAR CADASTRO
    // ==================================================

    async function handleFinalizarCadastro() {

        try {

            setErro("");

            setMensagemSucesso("");


            // ==================================================
            // VALIDAR PRODUTO
            // ==================================================

            if (!idProdutoSelecionado) {

                throw new Error(
                    "Selecione um produto."
                );

            }


            // ==================================================
            // VALIDAR COR
            // ==================================================

            if (!idCorSelecionada) {

                throw new Error(
                    "Selecione uma cor."
                );

            }


            // ==================================================
            // VALIDAR TAMANHOS
            // ==================================================

            if (
                tamanhosSelecionados.length === 0
            ) {

                throw new Error(
                    "Selecione pelo menos um tamanho."
                );

            }


            // ==================================================
            // VALIDAR QUANTIDADES
            // ==================================================

            for (
                const tamanho
                of tamanhosSelecionados
            ) {

                const quantidade =
                    quantidades[tamanho];


                if (
                    !quantidade ||
                    Number(quantidade) <= 0
                ) {

                    throw new Error(
                        `Informe uma quantidade válida para o tamanho ${tamanho}.`
                    );

                }

            }


            // ==================================================
            // TOKEN JWT
            // ==================================================

            const token =
                localStorage.getItem("token");


            if (!token) {

                throw new Error(
                    "Usuário não autenticado. Faça login novamente."
                );

            }


            setCarregandoCadastro(true);


            // ==================================================
            // CADASTRAR TODAS AS VARIAÇÕES
            // ==================================================

            for (
                const tamanho
                of tamanhosSelecionados
            ) {

                const corpo = {

                    tamanho:
                        tamanho,

                    quantidade:
                        Number(
                            quantidades[tamanho]
                        ),

                    id_cor:
                        Number(
                            idCorSelecionada
                        ),

                    id_produto:
                        Number(
                            idProdutoSelecionado
                        )

                };


                console.log(
                    "Enviando variação:",
                    corpo
                );


                const resposta =
                    await fetch(
                        "https://api-e-commerce-rjeo.onrender.com/produto/cadastro-variacao",
                        {

                            method: "POST",

                            headers: {

                                "Content-Type":
                                    "application/json",

                                Authorization:
                                    `Bearer ${token}`

                            },

                            body:
                                JSON.stringify(
                                    corpo
                                )

                        }
                    );


                const dados =
                    await resposta.json();


                // ==================================================
                // VERIFICAR RESPOSTA
                // ==================================================

                if (!resposta.ok) {

                    throw new Error(
                        dados.mensagem ||
                        `Erro ao cadastrar o tamanho ${tamanho}.`
                    );

                }


                if (!dados.sucesso) {

                    throw new Error(
                        dados.mensagem ||
                        `Erro ao cadastrar o tamanho ${tamanho}.`
                    );

                }

            }


            // ==================================================
            // SUCESSO
            // ==================================================

            setMensagemSucesso(
                "Variações cadastradas com sucesso!"
            );


        } catch (error) {

            console.error(
                "Erro ao finalizar cadastro:",
                error
            );


            setErro(
                error.message ||
                "Erro ao finalizar cadastro."
            );


        } finally {

            setCarregandoCadastro(false);

        }

    }


    // ==================================================
    // COR SELECIONADA
    // ==================================================

    const corSelecionada =
        cores.find(
            (item) =>
                String(item.id_cor) ===
                String(idCorSelecionada)
        );


    // ==================================================
    // RENDER
    // ==================================================

    return (

        <div className="cadastrar-quantidade">


            {/* ==================================================
                CABEÇALHO
            ================================================== */}

            <div className="cabecalho-cadastrar-quantidade">

                <button
                    type="button"
                    className="botao-voltar-cadastrar-quantidade"
                    onClick={onVoltar}
                >

                    ← Voltar

                </button>


                <h2>
                    Cadastrar Quantidade
                </h2>

            </div>


            {/* ==================================================
                ERRO
            ================================================== */}

            {erro && (

                <div className="cadastro-mensagem cadastro-erro">

                    ⚠️ {erro}

                </div>

            )}


            {/* ==================================================
                PRODUTO
            ================================================== */}

            <div className="campo-quantidade">

                <label htmlFor="produto-quantidade">

                    Produto

                </label>


                <select
                    id="produto-quantidade"
                    value={idProdutoSelecionado}
                    onChange={handleSelecionarProduto}
                    disabled={carregandoProdutos}
                >

                    <option value="">

                        {carregandoProdutos
                            ? "Carregando produtos..."
                            : "Selecione um produto"
                        }

                    </option>


                    {produtos.map((produto) => (

                        <option
                            key={produto.id_produto}
                            value={produto.id_produto}
                        >

                            {produto.nome_produto}

                        </option>

                    ))}

                </select>

            </div>


            {/* ==================================================
                PRODUTO SELECIONADO
            ================================================== */}

            {produtoSelecionado && (

                <div className="produto-selecionado">

                    <span>
                        Produto selecionado:
                    </span>

                    <strong>
                        {produtoSelecionado.nome_produto}
                    </strong>

                </div>

            )}


            {/* ==================================================
                COR
            ================================================== */}

            {idProdutoSelecionado && (

                <div className="campo-quantidade">

                    <label htmlFor="cor-quantidade">

                        Cor

                    </label>


                    <select
                        id="cor-quantidade"
                        value={idCorSelecionada}
                        onChange={handleSelecionarCor}
                    >

                        <option value="">

                            Selecione uma cor

                        </option>


                        {cores.map((cor) => (

                            <option
                                key={cor.id_cor}
                                value={cor.id_cor}
                            >

                                {cor.nome_cor}

                            </option>

                        ))}

                    </select>

                </div>

            )}


            {/* ==================================================
                COR SELECIONADA
            ================================================== */}

            {corSelecionada && (

                <div className="cor-selecionada">

                    <span>
                        Cor selecionada:
                    </span>

                    <strong>
                        {corSelecionada.nome_cor}
                    </strong>

                </div>

            )}


            {/* ==================================================
                TAMANHOS
            ================================================== */}

            {idCorSelecionada !== "" && (

                <>

                    <div className="campo-tamanhos">

                        <label className="label-tamanhos">

                            Selecione os tamanhos

                        </label>


                        <div className="lista-tamanhos">

                            {tamanhosDisponiveis.map(
                                (tamanho) => (

                                    <div
                                        className="item-tamanho"
                                        key={tamanho}
                                    >

                                        <label className="checkbox-tamanho">

                                            <input
                                                type="checkbox"
                                                checked={
                                                    tamanhosSelecionados.includes(
                                                        tamanho
                                                    )
                                                }
                                                onChange={() =>
                                                    handleSelecionarTamanho(
                                                        tamanho
                                                    )
                                                }
                                            />

                                            <span>
                                                {tamanho}
                                            </span>

                                        </label>


                                        {/* ==================================================
                                            QUANTIDADE
                                        ================================================== */}

                                        {tamanhosSelecionados.includes(
                                            tamanho
                                        ) && (

                                                <input
                                                    type="number"
                                                    className="input-quantidade-tamanho"
                                                    min="1"
                                                    step="1"
                                                    value={
                                                        quantidades[
                                                        tamanho
                                                        ] || ""
                                                    }
                                                    onChange={(
                                                        event
                                                    ) =>
                                                        handleAlterarQuantidade(
                                                            tamanho,
                                                            event
                                                                .target
                                                                .value
                                                        )
                                                    }
                                                    placeholder="Quantidade"
                                                />

                                            )}

                                    </div>

                                )
                            )}

                        </div>

                    </div>


                    {/* ==================================================
                        BOTÃO FINALIZAR CADASTRO
                    ================================================== */}

                    <button
                        type="button"
                        className="botao-cadastrar-variacao"
                        onClick={
                            handleFinalizarCadastro
                        }
                        disabled={
                            carregandoCadastro
                        }
                    >

                        {carregandoCadastro
                            ? "Cadastrando..."
                            : "Finalizar cadastro"
                        }

                    </button>


                    {/* ==================================================
                        RETORNO DO CADASTRO
                    ================================================== */}

                    {mensagemSucesso && (

                        <div className="cadastro-mensagem cadastro-sucesso">

                            ✅ {mensagemSucesso}

                        </div>

                    )}


                    {/* ==================================================
                        BOTÃO CONFERIR ESTOQUE
                    ================================================== */}

                    {mensagemSucesso && (

                        <button
                            type="button"
                            className="botao-cadastrar-variacao"
                            onClick={onConferirEstoque}
                        >

                            Conferir estoque

                        </button>

                    )}

                </>

            )}

        </div>

    );

}


export default CadastrarQuantidade;