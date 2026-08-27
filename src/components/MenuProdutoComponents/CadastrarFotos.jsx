import { useEffect, useState } from "react";
import "./CadastrarFotos.css";
import CadastrarQuantidade from "./CadastrarQuantidade";


function CadastrarFotos({ onVoltar, setOpcaoSelecionada}) {

    // ==================================================
    // CONTROLE DA TELA
    // ==================================================

    const [etapa, setEtapa] =
        useState("foto");


    // ==================================================
    // PRODUTOS SEM FOTO
    // ==================================================

    const [produtos, setProdutos] =
        useState([]);

    const [idProduto, setIdProduto] =
        useState("");

    const [produtoSelecionado, setProdutoSelecionado] =
        useState(null);

    const [carregandoProdutos, setCarregandoProdutos] =
        useState(false);


    // ==================================================
    // CORES DO PRODUTO
    // ==================================================

    const [cores, setCores] =
        useState([]);

    const [idCor, setIdCor] =
        useState("");

    const [carregandoCores, setCarregandoCores] =
        useState(false);


    // ==================================================
    // FOTOS
    // ==================================================

    const [fotos, setFotos] =
        useState([null, null, null, null, null]);


    // ==================================================
    // CONTROLE
    // ==================================================

    const [enviando, setEnviando] =
        useState(false);

    const [erro, setErro] =
        useState("");

    const [sucesso, setSucesso] =
        useState("");


    // ==================================================
    // BUSCAR PRODUTOS SEM FOTO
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


                const resposta =
                    await fetch(
                        "https://api-e-commerce-rjeo.onrender.com/produto/listar-sem-foto",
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
                        "Erro ao buscar produtos sem foto."
                    );

                }


                if (!dados.sucesso) {

                    throw new Error(
                        dados.mensagem ||
                        "Não foi possível carregar os produtos."
                    );

                }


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
    // BUSCAR CORES DO PRODUTO SEM FOTO
    // ==================================================

    async function carregarCores(id) {

        if (!id) {
            return;
        }


        try {

            setCarregandoCores(true);

            setErro("");

            setCores([]);

            setIdCor("");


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
                    `https://api-e-commerce-rjeo.onrender.com/produto/cores-sem-foto/${id}`,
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


            // ==================================================
            // ERRO HTTP
            // ==================================================

            if (!resposta.ok) {

                throw new Error(
                    dados.mensagem ||
                    "Erro ao buscar as cores sem foto."
                );

            }


            // ==================================================
            // ERRO DA API
            // ==================================================

            if (!dados.sucesso) {

                throw new Error(
                    dados.mensagem ||
                    "Não foi possível carregar as cores sem foto."
                );

            }


            // ==================================================
            // SALVAR CORES
            // ==================================================

            setCores(
                dados.cores || []
            );


        } catch (error) {

            console.error(
                "Erro ao carregar cores sem foto:",
                error
            );


            setErro(
                error.message ||
                "Erro ao carregar as cores sem foto."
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


        const produto =
            produtos.find(
                (item) =>
                    Number(item.id_produto) ===
                    Number(novoIdProduto)
            );


        setIdProduto(
            novoIdProduto
        );

        setProdutoSelecionado(
            produto || null
        );

        setIdCor("");

        setCores([]);

        setFotos([
            null,
            null,
            null,
            null,
            null
        ]);

        setErro("");

        setSucesso("");


        if (novoIdProduto) {

            carregarCores(
                novoIdProduto
            );

        }

    }


    // ==================================================
    // SELECIONAR COR
    // ==================================================

    function handleSelecionarCor(event) {

        setIdCor(
            event.target.value
        );

        setFotos([
            null,
            null,
            null,
            null,
            null
        ]);

        setErro("");

        setSucesso("");

    }


    // ==================================================
    // SELECIONAR FOTO
    // ==================================================

    function handleSelecionarFoto(
        event,
        indice
    ) {

        const arquivo =
            event.target.files[0];


        if (!arquivo) {

            const novasFotos = [
                ...fotos
            ];

            novasFotos[indice] = null;

            setFotos(
                novasFotos
            );

            return;

        }


        // ==================================================
        // VALIDAR TIPO
        // ==================================================

        if (!arquivo.type.startsWith("image/")) {

            setErro(
                "Selecione um arquivo de imagem válido."
            );

            event.target.value = "";

            return;

        }


        // ==================================================
        // LIMITE DE 10 MB
        // ==================================================

        const tamanhoMaximo =
            10 * 1024 * 1024;


        if (arquivo.size > tamanhoMaximo) {

            setErro(
                "A imagem deve ter no máximo 10 MB."
            );

            event.target.value = "";

            return;

        }


        // ==================================================
        // SALVAR FOTO
        // ==================================================

        const novasFotos = [
            ...fotos
        ];

        novasFotos[indice] =
            arquivo;


        setFotos(
            novasFotos
        );

        setErro("");

        setSucesso("");

    }


    // ==================================================
    // VERIFICAR SE O INPUT DEVE APARECER
    // ==================================================

    function deveExibirInput(indice) {

        // Primeiro input sempre aparece

        if (indice === 0) {
            return true;
        }


        // Os próximos só aparecem
        // quando o anterior foi preenchido

        return Boolean(
            fotos[indice - 1]
        );

    }


    // ==================================================
    // CADASTRAR FOTOS
    // ==================================================

    async function handleCadastrarFotos(event) {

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

        if (!idCor) {

            setErro(
                "Selecione uma cor."
            );

            return;

        }


        // ==================================================
        // VERIFICAR FOTOS
        // ==================================================

        const fotosSelecionadas =
            fotos.filter(
                (foto) => foto !== null
            );


        if (fotosSelecionadas.length === 0) {

            setErro(
                "Selecione pelo menos uma foto."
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

            setEnviando(true);


            // ==================================================
            // ENVIAR UMA FOTO POR VEZ
            // ==================================================

            for (
                let indice = 0;
                indice < fotos.length;
                indice++
            ) {

                const foto =
                    fotos[indice];


                // Se não existe foto nesse índice,
                // não envia nada

                if (!foto) {
                    continue;
                }


                // ==================================================
                // FORMDATA
                // ==================================================

                const formData =
                    new FormData();


                formData.append(
                    "foto",
                    foto
                );


                formData.append(
                    "id_produto",
                    String(idProduto)
                );


                formData.append(
                    "id_cor",
                    String(idCor)
                );


                // ==================================================
                // REQUEST
                // ==================================================

                const resposta =
                    await fetch(
                        "https://api-e-commerce-rjeo.onrender.com/produto/cadastro-fotos",
                        {
                            method: "POST",

                            headers: {
                                Authorization:
                                    `Bearer ${token}`
                            },

                            body:
                                formData
                        }
                    );


                const dados =
                    await resposta.json();


                console.log(
                    `Foto ${indice + 1}:`,
                    dados
                );


                // ==================================================
                // ERRO
                // ==================================================

                if (!resposta.ok) {

                    throw new Error(
                        dados.mensagem ||
                        `Erro ao cadastrar a foto ${indice + 1}.`
                    );

                }


                if (!dados.sucesso) {

                    throw new Error(
                        dados.mensagem ||
                        `Não foi possível cadastrar a foto ${indice + 1}.`
                    );

                }

            }


            // ==================================================
            // SUCESSO
            // ==================================================

            setSucesso(
                `${fotosSelecionadas.length} foto${fotosSelecionadas.length > 1
                    ? "s"
                    : ""
                } cadastrada${fotosSelecionadas.length > 1
                    ? "s"
                    : ""
                } com sucesso!`
            );


            // ==================================================
            // LIMPAR FOTOS
            // ==================================================

            setFotos([
                null,
                null,
                null,
                null,
                null
            ]);


            // ==================================================
            // LIMPAR INPUTS
            // ==================================================

            for (
                let indice = 0;
                indice < 5;
                indice++
            ) {

                const input =
                    document.getElementById(
                        `foto-produto-${indice}`
                    );


                if (input) {

                    input.value = "";

                }

            }


        } catch (error) {

            console.error(
                "Erro ao cadastrar fotos:",
                error
            );


            setErro(
                error.message ||
                "Erro ao cadastrar as fotos."
            );


        } finally {

            setEnviando(false);

        }

    }


    // ==================================================
    // IR PARA CADASTRAR VARIAÇÃO
    // ==================================================

    function irParaCadastrarVariacao() {

        setEtapa("variacao");

    }


    // ==================================================
    // TELA DE VARIAÇÃO
    // ==================================================

    if (etapa === "variacao") {

        return (

            <CadastrarQuantidade

                onVoltar={() =>
                    setEtapa("foto")
                }

                onConferirEstoque={() =>
                    setOpcaoSelecionada("listar")
                }

            />

        );

    }


    // ==================================================
    // RENDER
    // ==================================================

    return (

        <div className="cadastrar-fotos">


            {/* ==================================================
                CABEÇALHO
            ================================================== */}

            <div className="cabecalho-cadastrar-fotos">

                <button
                    type="button"
                    className="botao-voltar-cadastrar-fotos"
                    onClick={onVoltar}
                >

                    ← Voltar

                </button>


                <h1>
                    Cadastrar Fotos
                </h1>


                <button
                    type="button"
                    className="botao-pular-cadastro-fotos"
                    onClick={irParaCadastrarVariacao}
                    disabled={enviando}
                >

                    Pular →

                </button>

            </div>


            {/* ==================================================
                DESCRIÇÃO
            ================================================== */}

            <p className="cadastrar-fotos-descricao">

                Selecione um produto, uma cor e adicione as fotos.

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

            <div className="campo-foto">

                <label htmlFor="produto-foto">

                    Produto

                </label>


                <select
                    id="produto-foto"
                    value={idProduto}
                    onChange={handleSelecionarProduto}
                    disabled={
                        carregandoProdutos ||
                        enviando
                    }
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

                    <strong>
                        Produto selecionado:
                    </strong>

                    <span>
                        {produtoSelecionado.nome_produto}
                    </span>

                </div>

            )}


            {/* ==================================================
                COR
            ================================================== */}

            {idProduto && (

                <div className="campo-foto">

                    <label htmlFor="cor-foto">

                        Cor do produto

                    </label>


                    <select
                        id="cor-foto"
                        value={idCor}
                        onChange={handleSelecionarCor}
                        disabled={
                            carregandoCores ||
                            enviando
                        }
                    >

                        <option value="">

                            {carregandoCores
                                ? "Carregando cores..."
                                : "Selecione uma cor"
                            }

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
                FOTOS
            ================================================== */}

            {idCor && (

                <form
                    className="form-cadastrar-foto"
                    onSubmit={handleCadastrarFotos}
                >

                    {fotos.map(
                        (foto, indice) => {

                            if (
                                !deveExibirInput(indice)
                            ) {

                                return null;

                            }


                            const nomeFoto =
                                indice === 0
                                    ? "Foto principal"
                                    : `Foto ${indice + 1}`;


                            return (

                                <div
                                    className="campo-foto"
                                    key={indice}
                                >

                                    <label
                                        htmlFor={
                                            `foto-produto-${indice}`
                                        }
                                    >

                                        {nomeFoto}

                                    </label>


                                    <input
                                        id={
                                            `foto-produto-${indice}`
                                        }
                                        type="file"
                                        accept="image/*"
                                        onChange={
                                            (event) =>
                                                handleSelecionarFoto(
                                                    event,
                                                    indice
                                                )
                                        }
                                        disabled={
                                            enviando
                                        }
                                    />


                                </div>

                            );

                        }
                    )}


                    {/* ==================================================
    BOTÃO CADASTRAR FOTOS
================================================== */}

                    <button
                        type="submit"
                        className="botao-cadastrar-foto"
                        disabled={
                            enviando ||
                            !fotos.some(
                                (foto) =>
                                    foto !== null
                            )
                        }
                    >

                        {enviando
                            ? "Cadastrando fotos..."
                            : "Cadastrar Fotos"
                        }

                    </button>



                </form>

            )}

            <button
                type="button"
                className="botao-cadastrar-tamanho-quantidade"
                onClick={irParaCadastrarVariacao}
                disabled={enviando}
            >

                Cadastrar Tamanho e Quantidade

            </button>

        </div>

    );

}


export default CadastrarFotos;