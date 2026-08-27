import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Carrinho.css";

function Carrinho() {

    const navigate = useNavigate();

    // ==================================================
    // ESTADO DO CARRINHO
    // ==================================================

    const [carrinho, setCarrinho] = useState([]);


    // ==================================================
    // CARREGAR CARRINHO
    // ==================================================

    useEffect(() => {

        function carregarCarrinho() {

            const carrinhoSalvo =
                localStorage.getItem("carrinho");

            if (
                !carrinhoSalvo ||
                carrinhoSalvo === "undefined"
            ) {

                setCarrinho([]);

                return;

            }

            try {

                const carrinhoConvertido =
                    JSON.parse(carrinhoSalvo);

                if (Array.isArray(carrinhoConvertido)) {

                    setCarrinho(
                        carrinhoConvertido
                    );

                } else {

                    setCarrinho([]);

                }

            } catch (erro) {

                console.error(
                    "Erro ao carregar carrinho:",
                    erro
                );

                setCarrinho([]);

            }

        }


        carregarCarrinho();


        // Atualiza caso outro componente altere o carrinho

        window.addEventListener(
            "carrinhoAtualizado",
            carregarCarrinho
        );


        return () => {

            window.removeEventListener(
                "carrinhoAtualizado",
                carregarCarrinho
            );

        };

    }, []);


    // ==================================================
    // REMOVER PRODUTO
    // ==================================================

    function removerDoCarrinho(index) {

        const novoCarrinho =
            carrinho.filter(
                (_, i) => i !== index
            );


        setCarrinho(
            novoCarrinho
        );


        localStorage.setItem(
            "carrinho",
            JSON.stringify(
                novoCarrinho
            )
        );


        // Avisa o Header

        window.dispatchEvent(
            new Event(
                "carrinhoAtualizado"
            )
        );

    }


    // ==================================================
    // CALCULAR TOTAL
    // ==================================================

    const valorTotal =
        carrinho.reduce(

            (total, product) => {

                const preco =
                    Number(product.preco) || 0;

                const quantidade =
                    Number(product.quantidade) || 0;


                return total + (
                    preco * quantidade
                );

            },

            0

        );


    // ==================================================
    // FINALIZAR COMPRA
    // ==================================================

    function finalizarCompra() {

        const token =
            localStorage.getItem("token");


        console.log(
            "Token encontrado:",
            token
        );


        // ==============================================
        // NÃO ESTÁ LOGADO
        // ==============================================

        if (!token) {

            navigate(
                "/login",
                {
                    state: {
                        voltarPara:
                            "/compra-processo"
                    }
                }
            );

            return;

        }


        // ==============================================
        // ESTÁ LOGADO
        // ==============================================

        navigate(
            "/compra-processo"
        );

    }


    // ==================================================
    // CARRINHO VAZIO
    // ==================================================

    if (carrinho.length === 0) {

        return (

            <div className="carrinho-container">

                <div className="carrinho-card">

                    <h2>
                        Seu carrinho está vazio
                    </h2>


                    <p>
                        Adicione produtos ao seu carrinho.
                    </p>


                    <button
                        onClick={() =>
                            navigate("/produtos")
                        }
                    >
                        Adicionar mais produtos
                    </button>

                </div>

            </div>

        );

    }


    // ==================================================
    // RENDER
    // ==================================================

    return (

        <div className="carrinho-container">

            <div className="carrinho-card">

                <h2>
                    Produtos no carrinho
                </h2>


                {/* ======================================
                    PRODUTOS
                ====================================== */}

                {carrinho.map(
                    (product, index) => (

                        <div
                            className="carrinho-item"
                            key={
                                `${product.id_produto}-${product.id_cor}-${product.id_variacao_produto}-${index}`
                            }
                        >

                            {/* IMAGEM */}

                            <img
                                src={product.foto}
                                alt={
                                    product.nome_produto
                                }
                            />


                            {/* INFORMAÇÕES */}

                            <div className="carrinho-info">

                                <h3>
                                    {
                                        product.nome_produto
                                    }
                                </h3>


                                <p>
                                    Cor:{" "}
                                    {
                                        product.nome_cor ||
                                        "Não informado"
                                    }
                                </p>


                                <p>
                                    Tamanho:{" "}
                                    {
                                        product.tamanho ||
                                        "Não informado"
                                    }
                                </p>


                                <p>
                                    Quantidade:{" "}
                                    {
                                        product.quantidade
                                    }
                                </p>


                                <p>

                                    Preço unitário: R${" "}

                                    {Number(
                                        product.preco
                                    ).toFixed(2)}

                                </p>


                                <p className="item-total">

                                    Total do item: R${" "}

                                    {(
                                        Number(
                                            product.preco
                                        ) *
                                        Number(
                                            product.quantidade
                                        )
                                    ).toFixed(2)}

                                </p>

                            </div>


                            {/* REMOVER */}

                            <button
                                className="remover-item"
                                onClick={() =>
                                    removerDoCarrinho(
                                        index
                                    )
                                }
                            >
                                Remover item
                            </button>

                        </div>

                    )
                )}


                {/* ======================================
                    TOTAL
                ====================================== */}

                <div className="carrinho-total">

                    <h2>

                        Total: R${" "}

                        {
                            valorTotal.toFixed(2)
                        }

                    </h2>

                </div>


                {/* ======================================
                    CONTINUAR COMPRANDO
                ====================================== */}

                <button
                    className="continuar-comprando"
                    onClick={() =>
                        navigate("/produtos")
                    }
                >
                    Adicionar mais produtos
                </button>


                {/* ======================================
                    FINALIZAR COMPRA
                ====================================== */}

                <button
                    className="finalizar-compra"
                    onClick={
                        finalizarCompra
                    }
                >
                    Finalizar compra
                </button>

            </div>

        </div>

    );

}


export default Carrinho;