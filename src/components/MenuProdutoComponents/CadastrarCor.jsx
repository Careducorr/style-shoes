import { useEffect, useState } from "react";
import "./CadastrarCor.css";
import CadastrarFotos from "./CadastrarFotos";


function CadastrarCor({ onVoltar, setOpcaoSelecionada}) {

    // ==================================================
    // CONTROLE DA TELA
    // ==================================================

    const [etapa, setEtapa] =
        useState("cor");

    const [animando, setAnimando] =
        useState(false);


    // ==================================================
    // PRODUTOS SEM COR
    // ==================================================

    const [produtos, setProdutos] =
        useState([]);

    const [idProduto, setIdProduto] =
        useState("");

    const [produtoSelecionado, setProdutoSelecionado] =
        useState(null);

    const [carregandoProdutos, setCarregandoProdutos] =
        useState(true);


    // ==================================================
    // CORES DO PRODUTO
    // ==================================================

    const [cores, setCores] =
        useState([]);


    // ==================================================
    // NOVA COR
    // ==================================================

    const [cor, setCor] =
        useState("");


    // ==================================================
    // CONTROLE
    // ==================================================

    const [carregando, setCarregando] =
        useState(false);

    const [carregandoCores, setCarregandoCores] =
        useState(false);

    const [erro, setErro] =
        useState("");

    const [sucesso, setSucesso] =
        useState("");


    // ==================================================
    // FORMATAR NOME DA COR
    // ==================================================

    function formatarNomeCor(nome) {

        if (!nome) {
            return "";
        }

        return (
            nome.charAt(0).toUpperCase() +
            nome.slice(1).toLowerCase()
        );

    }


    // ==================================================
    // BUSCAR PRODUTOS SEM COR
    // ==================================================

    useEffect(() => {

        async function carregarProdutos() {

            try {

                setCarregandoProdutos(true);

                setErro("");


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


                // ==================================================
                // REQUEST
                // ==================================================

                const resposta =
                    await fetch(
                        "https://api-e-commerce-rjeo.onrender.com/produto/produtos-sem-cor",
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
                // ERRO DA API
                // ==================================================

                if (!resposta.ok) {

                    throw new Error(
                        dados.mensagem ||
                        "Erro ao buscar produtos."
                    );

                }


                if (!dados.sucesso) {

                    throw new Error(
                        dados.mensagem ||
                        "Não foi possível carregar os produtos."
                    );

                }


                // ==================================================
                // GUARDAR PRODUTOS
                // ==================================================

                setProdutos(
                    dados.produtos || []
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
    // BUSCAR CORES DO PRODUTO
    // ==================================================

    async function carregarCores(id) {

        if (!id) {
            return;
        }


        try {

            setCarregandoCores(true);

            setErro("");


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


            // ==================================================
            // REQUEST
            // ==================================================

            const resposta =
                await fetch(
                    `https://api-e-commerce-rjeo.onrender.com/produto/cores-produto/${id}`,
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
            // PRODUTO SEM CORES
            // ==================================================

            if (resposta.status === 404) {

                setCores([]);

                return;

            }


            // ==================================================
            // ERRO DA API
            // ==================================================

            if (!resposta.ok) {

                throw new Error(
                    dados.mensagem ||
                    "Erro ao buscar as cores do produto."
                );

            }


            if (!dados.sucesso) {

                throw new Error(
                    dados.mensagem ||
                    "Não foi possível carregar as cores."
                );

            }


            // ==================================================
            // GUARDAR CORES
            // ==================================================

            setCores(
                dados.cores || []
            );


        } catch (error) {

            console.error(
                "Erro ao carregar cores:",
                error
            );


            setErro(
                error.message ||
                "Erro ao carregar as cores do produto."
            );


        } finally {

            setCarregandoCores(false);

        }

    }


    // ==================================================
    // SELECIONAR PRODUTO
    // ==================================================

    function handleSelecionarProduto(event) {

        const novoIdProduto =
            event.target.value;


        // ==================================================
        // LOCALIZAR PRODUTO
        // ==================================================

        const produto =
            produtos.find(
                (item) =>
                    Number(item.id_produto) ===
                    Number(novoIdProduto)
            );


        // ==================================================
        // GUARDAR PRODUTO
        // ==================================================

        setIdProduto(
            novoIdProduto
        );

        setProdutoSelecionado(
            produto || null
        );


        // ==================================================
        // LIMPAR ESTADOS
        // ==================================================

        setCor("");

        setErro("");

        setSucesso("");

        setCores([]);


        // ==================================================
        // BUSCAR CORES
        // ==================================================

        if (novoIdProduto) {

            carregarCores(
                novoIdProduto
            );

        }

    }


    // ==================================================
    // CADASTRAR COR
    // ==================================================

    async function handleSubmit(event) {

        event.preventDefault();


        setErro("");

        setSucesso("");


        // ==================================================
        // VALIDAR PRODUTO
        // ==================================================

        if (!idProduto) {

            setErro(
                "Selecione um produto."
            );

            return;

        }


        // ==================================================
        // VALIDAR COR
        // ==================================================

        if (!cor.trim()) {

            setErro(
                "Informe a cor do produto."
            );

            return;

        }


        // ==================================================
        // NOME DA COR
        // ==================================================

        const nomeCor =
            cor.trim();


        // ==================================================
        // VERIFICAR COR DUPLICADA
        // ==================================================

        const corJaCadastrada =
            cores.some(
                (item) =>
                    item.nome_cor.toLowerCase() ===
                    nomeCor.toLowerCase()
            );


        if (corJaCadastrada) {

            setErro(
                "Essa cor já foi cadastrada para este produto."
            );

            return;

        }


        // ==================================================
        // TOKEN JWT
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

                cor: nomeCor,

                id_produto:
                    Number(idProduto)

            };


            // ==================================================
            // REQUEST
            // ==================================================

            const resposta =
                await fetch(
                    "https://api-e-commerce-rjeo.onrender.com/produto/cadastro-cor",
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
                    "Erro ao cadastrar a cor."
                );

            }


            // ==================================================
            // ERRO DA API
            // ==================================================

            if (!dados.sucesso) {

                throw new Error(
                    dados.mensagem ||
                    "Não foi possível cadastrar a cor."
                );

            }


            // ==================================================
            // LIMPAR INPUT
            // ==================================================

            setCor("");


            // ==================================================
            // ATUALIZAR LISTA DE CORES
            // ==================================================

            await carregarCores(
                idProduto
            );


            // ==================================================
            // MENSAGEM DE SUCESSO
            // ==================================================

            setSucesso(
                `Cor "${formatarNomeCor(nomeCor)}" cadastrada com sucesso!`
            );


        } catch (error) {

            console.error(
                "Erro ao cadastrar cor:",
                error
            );


            setErro(
                error.message ||
                "Erro ao cadastrar a cor."
            );


        } finally {

            setCarregando(false);

        }

    }


    // ==================================================
    // IR PARA CADASTRAR FOTOS
    // ==================================================

    function irParaCadastrarFotos() {

        setAnimando(true);


        setTimeout(() => {

            setEtapa("foto");

            setAnimando(false);

        }, 500);

    }


    // ==================================================
    // VOLTAR PARA CADASTRAR COR
    // ==================================================

    function voltarParaCadastrarCor() {

        setAnimando(true);


        setTimeout(() => {

            setEtapa("cor");

            setAnimando(false);

        }, 500);

    }


    // ==================================================
    // TELA CADASTRAR FOTOS
    // ==================================================

    if (etapa === "foto") {

        return (

            <div
                className={
                    `tela-cadastrar-foto ${
                        animando
                            ? "saindo-direita"
                            : "entrando-direita"
                    }`
                }
            >

                <CadastrarFotos
                    onVoltar={voltarParaCadastrarCor}
                    setOpcaoSelecionada={setOpcaoSelecionada}
                />

            </div>

        );

    }


    // ==================================================
    // RENDER CADASTRAR COR
    // ==================================================

    return (

        <div
            className={
                `cadastrar-cor ${
                    animando
                        ? "saindo-esquerda"
                        : "entrando-esquerda"
                }`
            }
        >


           {/* ==================================================
    CABEÇALHO
================================================== */}

<div className="cabecalho-cadastrar-cor">

    <button
        type="button"
        className="botao-voltar-cadastrar-cor"
        onClick={onVoltar}
    >

        ← Voltar

    </button>


    <h2>
        Cadastrar Cores
    </h2>


    {/* ==================================================
        BOTÃO PULAR
    ================================================== */}

    <button
        type="button"
        className="botao-pular-cadastro"
        onClick={irParaCadastrarFotos}
        disabled={animando}
    >

        Pular →

    </button>

</div>


            {/* ==================================================
                DESCRIÇÃO
            ================================================== */}

            <p className="cadastrar-cor-descricao">

                Selecione um produto e cadastre as cores disponíveis.

            </p>


            {/* ==================================================
                ERRO
            ================================================== */}

            {erro && (

                <div className="cadastro-mensagem cadastro-erro">

                    ⚠️ {erro}

                </div>

            )}


            {/* ==================================================
                SUCESSO
            ================================================== */}

            {sucesso && (

                <div className="cadastro-mensagem cadastro-sucesso">

                    ✅ {sucesso}

                </div>

            )}


            {/* ==================================================
                PRODUTO
            ================================================== */}

            <div className="campo-cor">

                <label htmlFor="produto">

                    Produto

                </label>


                {carregandoProdutos ? (

                    <select disabled>

                        <option>

                            Carregando produtos...

                        </option>

                    </select>

                ) : (

                    <select
                        id="produto"
                        value={idProduto}
                        onChange={handleSelecionarProduto}
                        disabled={
                            Boolean(idProduto) ||
                            carregando
                        }
                    >

                        <option value="">

                            Selecione um produto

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

                )}

            </div>


            {/* ==================================================
                PRODUTO SELECIONADO
            ================================================== */}

            {produtoSelecionado && (

                <div className="produto-selecionado">

                    <strong>
                        Produto selecionado:
                    </strong>

                    <span>
                        {produtoSelecionado.nome_produto}
                    </span>

                </div>

            )}


            {/* ==================================================
                LISTA DE CORES
            ================================================== */}

            {idProduto && (

                <div className="lista-cores">

                    <h3>
                        Cores cadastradas
                    </h3>


                    {carregandoCores ? (

                        <p>
                            Carregando cores...
                        </p>

                    ) : cores.length === 0 ? (

                        <p>
                            Nenhuma cor cadastrada para este produto.
                        </p>

                    ) : (

                        <div className="cores-lista">

                            {cores.map((item) => (

                                <div
                                    className="item-cor"
                                    key={item.id_cor}
                                >

                                    {formatarNomeCor(
                                        item.nome_cor
                                    )}

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            )}


            {/* ==================================================
                FORMULÁRIO
            ================================================== */}

            {idProduto && (

                <form
                    className="form-cadastrar-cor"
                    onSubmit={handleSubmit}
                >


                    {/* ==================================================
                        COR
                    ================================================== */}

                    <div className="campo-cor">

                        <label htmlFor="cor">

                            {cores.length === 0
                                ? "Cadastrar cor"
                                : "Adicionar outra cor"
                            }

                        </label>


                        <input
                            id="cor"
                            type="text"
                            value={cor}
                            onChange={(event) =>
                                setCor(
                                    event.target.value
                                )
                            }
                            placeholder="Ex.: Preto"
                            maxLength={50}
                            required
                            disabled={carregando}
                        />

                    </div>


                    {/* ==================================================
                        BOTÃO CADASTRAR COR
                    ================================================== */}

                    <button
                        type="submit"
                        className="botao-cadastrar-cor"
                        disabled={carregando}
                    >

                        {carregando
                            ? "Cadastrando..."
                            : "Cadastrar Cor"
                        }

                    </button>

                </form>

            )}


            {/* ==================================================
                BOTÃO CADASTRAR FOTOS
                SEM DEPENDER DE PRODUTO OU COR
            ================================================== */}

            <button
                type="button"
                className="botao-cadastrar-fotos"
                onClick={irParaCadastrarFotos}
            >

                Cadastrar Fotos →

            </button>


        </div>

    );

}


export default CadastrarCor;