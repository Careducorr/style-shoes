import { useEffect, useState } from "react";
import "./DeletarProduto.css";


function DeletarProduto() {

    // ==================================================
    // PRODUTOS
    // ==================================================

    const [produtos, setProdutos] =
        useState([]);


    const [idProduto, setIdProduto] =
        useState("");


    const [produtoSelecionado, setProdutoSelecionado] =
        useState(null);


    // ==================================================
    // CONTROLE
    // ==================================================

    const [carregando, setCarregando] =
        useState(true);


    const [deletando, setDeletando] =
        useState(false);


    // ==================================================
    // MENSAGENS
    // ==================================================

    const [erro, setErro] =
        useState("");


    const [sucesso, setSucesso] =
        useState("");


    // ==================================================
    // BUSCAR PRODUTOS
    // ==================================================

    useEffect(() => {

        async function carregarProdutos() {

            try {

                setCarregando(true);

                setErro("");


                // ==================================================
                // JWT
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
                        "https://api-e-commerce-rjeo.onrender.com/relatorio/estoque",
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
                        "Erro ao buscar os produtos."
                    );

                }


                // ==================================================
                // ERRO DA API
                // ==================================================

                if (!dados.sucesso) {

                    throw new Error(
                        dados.mensagem ||
                        "Não foi possível carregar os produtos."
                    );

                }


                // ==================================================
                // PRODUTOS DO RELATÓRIO
                // ==================================================

                const relatorio =
                    dados.relatorio || [];


                // ==================================================
                // AGRUPAR PRODUTOS
                // ==================================================

                const produtosUnicos = [];


                relatorio.forEach((item) => {

                    const existe =
                        produtosUnicos.some(
                            (produto) =>
                                Number(produto.id_produto) ===
                                Number(item.id_produto)
                        );


                    if (!existe) {

                        produtosUnicos.push(item);

                    }

                });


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

                setCarregando(false);

            }

        }


        carregarProdutos();

    }, []);


    // ==================================================
    // SELECIONAR PRODUTO
    // ==================================================

    function handleSelecionarProduto(event) {

        const novoId =
            event.target.value;


        setIdProduto(
            novoId
        );


        setErro("");

        setSucesso("");


        if (!novoId) {

            setProdutoSelecionado(null);

            return;

        }


        const produto =
            produtos.find(
                (item) =>
                    Number(item.id_produto) ===
                    Number(novoId)
            );


        setProdutoSelecionado(
            produto || null
        );

    }


    // ==================================================
    // DELETAR PRODUTO
    // ==================================================

    async function handleDeletarProduto() {

        setErro("");

        setSucesso("");


        // ==================================================
        // VALIDAR PRODUTO
        // ==================================================

        if (!idProduto || !produtoSelecionado) {

            setErro(
                "Selecione um produto para excluir."
            );

            return;

        }


        // ==================================================
        // CONFIRMAÇÃO
        // ==================================================

        const confirmar =
            window.confirm(

                `ATENÇÃO!\n\n` +

                `Você está prestes a excluir o produto ` +
                `"${produtoSelecionado.produto || produtoSelecionado.nome_produto}".\n\n` +

                `Essa ação irá excluir também todas as ` +
                `cores, fotos, tamanhos, quantidades e ` +
                `demais variações relacionadas a este produto.\n\n` +

                `Essa ação NÃO poderá ser desfeita.\n\n` +

                `Deseja realmente continuar?`

            );


        if (!confirmar) {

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

            setDeletando(true);


            // ==================================================
            // DELETE
            // ==================================================

            const resposta =
                await fetch(
                    `https://api-e-commerce-rjeo.onrender.com/produto/delete/${idProduto}`,
                    {

                        method: "DELETE",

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
                    "Erro ao excluir o produto."
                );

            }


            // ==================================================
            // ERRO DA API
            // ==================================================

            if (!dados.sucesso) {

                throw new Error(
                    dados.mensagem ||
                    "Não foi possível excluir o produto."
                );

            }


            // ==================================================
            // SUCESSO
            // ==================================================

            setSucesso(
                `Produto "${produtoSelecionado.produto || produtoSelecionado.nome_produto}" excluído com sucesso!`
            );


            // ==================================================
            // REMOVER DA LISTA
            // ==================================================

            setProdutos(
                (produtosAtuais) =>
                    produtosAtuais.filter(
                        (produto) =>
                            Number(produto.id_produto) !==
                            Number(idProduto)
                    )
            );


            // ==================================================
            // LIMPAR SELEÇÃO
            // ==================================================

            setIdProduto("");

            setProdutoSelecionado(null);


        } catch (error) {

            console.error(
                "Erro ao excluir produto:",
                error
            );


            setErro(
                error.message ||
                "Erro ao excluir o produto."
            );


        } finally {

            setDeletando(false);

        }

    }


    // ==================================================
    // CARREGANDO
    // ==================================================

    if (carregando) {

        return (

            <div className="deletar-produto">

                <p className="deletar-loading">

                    Carregando produtos...

                </p>

            </div>

        );

    }


    // ==================================================
    // RENDER
    // ==================================================

    return (

        <div className="deletar-produto">


            {/* ==================================================
                CABEÇALHO
            ================================================== */}

            <div className="cabecalho-deletar-produto">

                <h2>
                    Deletar Produto
                </h2>

                <p>
                    Selecione o produto que deseja excluir.
                </p>

            </div>


            {/* ==================================================
                ERRO
            ================================================== */}

            {erro && (

                <div className="deletar-mensagem deletar-erro">

                    ⚠️ {erro}

                </div>

            )}


            {/* ==================================================
                SUCESSO
            ================================================== */}

            {sucesso && (

                <div className="deletar-mensagem deletar-sucesso">

                    ✅ {sucesso}

                </div>

            )}


            {/* ==================================================
                NENHUM PRODUTO
            ================================================== */}

            {produtos.length === 0 ? (

                <div className="deletar-mensagem">

                    Nenhum produto cadastrado.

                </div>

            ) : (

                <>

                    {/* ==================================================
                        SELECIONAR PRODUTO
                    ================================================== */}

                    <div className="campo-deletar-produto">

                        <label htmlFor="produto-deletar">

                            Produto

                        </label>


                        <select
                            id="produto-deletar"
                            value={idProduto}
                            onChange={
                                handleSelecionarProduto
                            }
                            disabled={deletando}
                        >

                            <option value="">

                                Selecione um produto

                            </option>


                            {produtos.map((produto) => (

                                <option
                                    key={produto.id_produto}
                                    value={produto.id_produto}
                                >

                                    {produto.produto ||
                                        produto.nome_produto
                                    }

                                </option>

                            ))}

                        </select>

                    </div>


                    {/* ==================================================
                        PRODUTO SELECIONADO
                    ================================================== */}

                    {produtoSelecionado && (

                        <div className="produto-deletar-card">


                            <div className="produto-deletar-foto">

                                {produtoSelecionado.foto_principal ? (

                                    <img
                                        src={
                                            produtoSelecionado.foto_principal
                                        }
                                        alt={
                                            produtoSelecionado.produto ||
                                            produtoSelecionado.nome_produto
                                        }
                                    />

                                ) : (

                                    <div className="produto-sem-foto">

                                        📷

                                    </div>

                                )}

                            </div>


                            <div className="produto-deletar-info">

                                <h3>

                                    {produtoSelecionado.produto ||
                                        produtoSelecionado.nome_produto
                                    }

                                </h3>


                                <p>

                                    <strong>
                                        Marca:
                                    </strong>{" "}

                                    {produtoSelecionado.marca}

                                </p>


                                <p>

                                    <strong>
                                        Valor:
                                    </strong>{" "}

                                    R${" "}

                                    {Number(
                                        produtoSelecionado.valor
                                    ).toFixed(2)}

                                </p>


                                <p>

                                    <strong>
                                        ID:
                                    </strong>{" "}

                                    {produtoSelecionado.id_produto}

                                </p>

                            </div>

                        </div>

                    )}


                    {/* ==================================================
                        AVISO
                    ================================================== */}

                    {produtoSelecionado && (

                        <div className="aviso-exclusao">

                            <strong>
                                ⚠️ Atenção
                            </strong>

                            <p>

                                Ao excluir este produto, todas as
                                informações relacionadas a ele também
                                serão excluídas, incluindo:

                            </p>


                            <ul>

                                <li>
                                    Cores
                                </li>

                                <li>
                                    Fotos
                                </li>

                                <li>
                                    Tamanhos
                                </li>

                                <li>
                                    Quantidades em estoque
                                </li>

                                <li>
                                    Outras variações do produto
                                </li>

                            </ul>


                            <p>

                                <strong>
                                    Essa ação não poderá ser desfeita.
                                </strong>

                            </p>

                        </div>

                    )}


                    {/* ==================================================
                        BOTÃO
                    ================================================== */}

                    {produtoSelecionado && (

                        <button
                            type="button"
                            className="botao-deletar-produto"
                            onClick={
                                handleDeletarProduto
                            }
                            disabled={deletando}
                        >

                            {deletando
                                ? "Excluindo produto..."
                                : "🗑️ Excluir Produto"
                            }

                        </button>

                    )}

                </>

            )}

        </div>

    );

}


export default DeletarProduto;