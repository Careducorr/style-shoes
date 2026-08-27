import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CompraProcesso.css";


function CompraProcesso() {

    const navigate = useNavigate();


    // ==================================================
    // ESTADOS
    // ==================================================

    const [carrinho, setCarrinho] = useState([]);

    const [loading, setLoading] = useState(false);

    const [verificandoLogin, setVerificandoLogin] =
        useState(true);

    const [mensagem, setMensagem] = useState(null);

    const [endereco, setEndereco] = useState({

        cep: "",

        logradouro: "",

        numero: "",

        complemento: "",

        bairro: "",

        cidade: "",

        estado: ""

    });


    // ==================================================
    // VERIFICAR LOGIN E CARREGAR CARRINHO
    // ==================================================

    useEffect(() => {

        const token =
            localStorage.getItem("token");


        console.log(
            "TOKEN NA COMPRA:",
            token
        );


        // ==============================================
        // NÃO ESTÁ LOGADO
        // ==============================================

        if (!token) {

            navigate(
                "/login",
                {
                    replace: true,

                    state: {
                        voltarPara:
                            "/compra-processo"
                    }
                }
            );

            return;

        }


        // ==============================================
        // USUÁRIO ESTÁ LOGADO
        // ==============================================

        const carrinhoSalvo =
            localStorage.getItem("carrinho");


        if (
            !carrinhoSalvo ||
            carrinhoSalvo === "undefined"
        ) {

            setCarrinho([]);

        } else {

            try {

                const carrinhoConvertido =
                    JSON.parse(carrinhoSalvo);


                if (
                    Array.isArray(
                        carrinhoConvertido
                    )
                ) {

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


        // ==============================================
        // TERMINOU VERIFICAÇÃO
        // ==============================================

        setVerificandoLogin(false);


    }, [navigate]);

    // ==================================================
    // BUSCAR ENDEREÇO PELO CEP
    // ==================================================

    async function buscarCep(event) {

        const cep = event.target.value;

        // Atualiza o CEP digitado
        setEndereco({
            ...endereco,
            cep: cep
        });


        // Remove caracteres que não sejam números
        const cepNumeros =
            cep.replace(/\D/g, "");


        // Só consulta quando tiver 8 números
        if (cepNumeros.length !== 8) {
            return;
        }


        try {

            const resposta =
                await fetch(
                    `https://viacep.com.br/ws/${cepNumeros}/json/`
                );


            const dados =
                await resposta.json();


            // CEP não encontrado
            if (dados.erro) {

                setMensagem({

                    sucesso: false,

                    texto:
                        "CEP não encontrado."

                });

                return;

            }


            // Preenche automaticamente o endereço
            setEndereco({

                cep: cep,

                logradouro:
                    dados.logradouro || "",

                numero:
                    endereco.numero,

                complemento:
                    endereco.complemento,

                bairro:
                    dados.bairro || "",

                cidade:
                    dados.localidade || "",

                estado:
                    dados.uf || ""

            });


            // Remove mensagem anterior
            setMensagem(null);


        } catch (erro) {

            console.error(
                "Erro ao consultar CEP:",
                erro
            );


            setMensagem({

                sucesso: false,

                texto:
                    "Não foi possível consultar o CEP."

            });

        }

    }


    // ==================================================
    // ALTERAR ENDEREÇO
    // ==================================================

    function alterarEndereco(event) {

        const {
            name,
            value
        } = event.target;


        setEndereco({

            ...endereco,

            [name]: value

        });

    }


    // ==================================================
    // INICIAR COMPRA
    // ==================================================

    async function iniciarCompra(event) {

        event.preventDefault();


        setMensagem(null);


        // ==============================================
        // VERIFICAR JWT
        // ==============================================

        const token =
            localStorage.getItem("token");


        if (!token) {

            navigate(
                "/login",
                {
                    replace: true,

                    state: {
                        voltarPara:
                            "/compra-processo"
                    }
                }
            );

            return;

        }


        // ==============================================
        // VERIFICAR CARRINHO
        // ==============================================

        if (
            carrinho.length === 0
        ) {

            setMensagem({

                sucesso: false,

                texto:
                    "Seu carrinho está vazio."

            });

            return;

        }


        // ==============================================
        // VERIFICAR ENDEREÇO
        // ==============================================

        if (

            !endereco.cep ||
            !endereco.logradouro ||
            !endereco.numero ||
            !endereco.bairro ||
            !endereco.cidade ||
            !endereco.estado

        ) {

            setMensagem({

                sucesso: false,

                texto:
                    "Preencha todos os campos obrigatórios do endereço."

            });

            return;

        }


        // ==============================================
        // MONTAR ITENS
        // ==============================================

        const itens =
            carrinho.map(
                (item) => ({

                    id_variacao_produto:
                        item.id_variacao_produto,

                    quantidade:
                        item.quantidade

                })
            );


        // ==============================================
        // MONTAR BODY
        // ==============================================

        const body = {

            cep:
                endereco.cep,

            logradouro:
                endereco.logradouro,

            numero:
                endereco.numero,

            complemento:
                endereco.complemento,

            bairro:
                endereco.bairro,

            cidade:
                endereco.cidade,

            estado:
                endereco.estado,

            itens:
                itens

        };


        // ==============================================
        // REQUEST
        // ==============================================

        try {

            setLoading(true);


            const response =
                await fetch(
                    "https://api-e-commerce-rjeo.onrender.com/compra/iniciada",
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


            // ==========================================
            // RESPOSTA
            // ==========================================

            const data =
                await response.json();


            // ==========================================
            // ERRO
            // ==========================================

            if (!response.ok) {


                // ======================================
                // JWT INVÁLIDO OU EXPIRADO
                // ======================================

                if (
                    response.status === 401
                ) {

                    localStorage.removeItem(
                        "token"
                    );

                    localStorage.removeItem(
                        "usuarioLogado"
                    );


                    navigate(
                        "/login",
                        {
                            replace: true,

                            state: {
                                voltarPara:
                                    "/compra-processo"
                            }
                        }
                    );

                    return;

                }


                throw new Error(

                    data.mensagem ||
                    "Erro ao iniciar compra."

                );

            }


            // ==========================================
            // SUCESSO
            // ==========================================

            setMensagem({

                sucesso: true,

                texto:
                    "Endereço da compra cadastrado!"

            });


            console.log(
                "Compra criada:",
                data
            );

            // ==========================================
            // LIMPAR CARRINHO
            // ==========================================

            localStorage.removeItem(
                "carrinho"
            );


            // ==========================================
            // AVISAR O HEADER
            // ==========================================

            window.dispatchEvent(
                new Event(
                    "carrinhoAtualizado"
                )
            );

            // ==========================================
            // PRÓXIMA ETAPA
            // ==========================================

            setTimeout(() => {

                navigate(
                    "/pagamento"
                );

            }, 1500);


        } catch (error) {

            console.error(
                "Erro ao iniciar compra:",
                error
            );


            setMensagem({

                sucesso: false,

                texto:
                    error.message ||
                    "Erro ao iniciar compra."

            });

        } finally {

            setLoading(false);

        }

    }


    // ==================================================
    // CALCULAR TOTAL
    // ==================================================

    const valorTotal =
        carrinho.reduce(

            (total, item) =>

                total +
                (
                    Number(item.preco) *
                    Number(item.quantidade)
                ),

            0

        );


    // ==================================================
    // AGUARDANDO VERIFICAÇÃO
    // ==================================================

    if (verificandoLogin) {

        return (

            <div className="compra-processo-container">

                <div className="compra-processo-card">

                    <p>
                        Verificando login...
                    </p>

                </div>

            </div>

        );

    }


    // ==================================================
    // RENDER
    // ==================================================

    return (

        <div className="compra-processo-container">


            <div className="compra-processo-card">


                {/* ==================================
                    TÍTULO
                ================================== */}

                <h1>
                    Compra em processo
                </h1>


                <p className="compra-subtitulo">

                    Confirme seus dados para
                    continuar com a compra.

                </p>


                {/* ==================================
                    RESUMO DOS PRODUTOS
                ================================== */}

                <div className="compra-resumo">

                    <h2>
                        Seus produtos
                    </h2>


                    {carrinho.map(
                        (item, index) => (

                            <div
                                className="compra-item"
                                key={
                                    `${item.id_variacao_produto}-${index}`
                                }
                            >


                                {/* IMAGEM */}

                                <img
                                    src={item.foto}
                                    alt={
                                        item.nome_produto
                                    }
                                />


                                {/* INFORMAÇÕES */}

                                <div>

                                    <h3>
                                        {
                                            item.nome_produto
                                        }
                                    </h3>


                                    <p>

                                        Cor:{" "}

                                        {
                                            item.nome_cor ||
                                            "Não informado"
                                        }

                                    </p>


                                    <p>

                                        Tamanho:{" "}

                                        {
                                            item.tamanho
                                        }

                                    </p>


                                    <p>

                                        Quantidade:{" "}

                                        {
                                            item.quantidade
                                        }

                                    </p>

                                </div>


                                {/* SUBTOTAL */}

                                <strong>

                                    R${" "}

                                    {(
                                        Number(
                                            item.preco
                                        ) *
                                        Number(
                                            item.quantidade
                                        )
                                    ).toFixed(2)}

                                </strong>

                            </div>

                        )
                    )}


                    {/* ==================================
                        TOTAL
                    ================================== */}

                    <div className="compra-total">

                        Total: R${" "}

                        {
                            valorTotal.toFixed(2)
                        }

                    </div>

                </div>


                {/* ==================================
                    ENDEREÇO
                ================================== */}

                <form
                    onSubmit={
                        iniciarCompra
                    }
                >

                    <div className="compra-endereco">

                        <h2>
                            Endereço de entrega
                        </h2>


                        {/* CEP */}

                        <input
                            type="text"
                            name="cep"
                            placeholder="CEP"
                            value={endereco.cep}
                            onChange={buscarCep}
                            maxLength="9"
                        />


                        {/* LOGRADOURO */}

                        <input
                            type="text"
                            name="logradouro"
                            placeholder="Logradouro"
                            value={
                                endereco.logradouro
                            }
                            onChange={
                                alterarEndereco
                            }
                        />


                        {/* NÚMERO + COMPLEMENTO */}

                        <div className="endereco-linha">

                            <input
                                type="text"
                                name="numero"
                                placeholder="Número"
                                value={
                                    endereco.numero
                                }
                                onChange={
                                    alterarEndereco
                                }
                            />


                            <input
                                type="text"
                                name="complemento"
                                placeholder="Complemento"
                                value={
                                    endereco.complemento
                                }
                                onChange={
                                    alterarEndereco
                                }
                            />

                        </div>


                        {/* BAIRRO */}

                        <input
                            type="text"
                            name="bairro"
                            placeholder="Bairro"
                            value={
                                endereco.bairro
                            }
                            onChange={
                                alterarEndereco
                            }
                        />


                        {/* CIDADE + ESTADO */}

                        <div className="endereco-linha">

                            <input
                                type="text"
                                name="cidade"
                                placeholder="Cidade"
                                value={
                                    endereco.cidade
                                }
                                onChange={
                                    alterarEndereco
                                }
                            />

                            <input
                                type="text"
                                name="estado"
                                placeholder="Estado"
                                maxLength="2"
                                value={
                                    endereco.estado
                                }
                                onChange={
                                    alterarEndereco
                                }
                            />

                        </div>

                    </div>


                    {/* ==================================
                        MENSAGEM
                    ================================== */}

                    {mensagem && (

                        <span
                            className={
                                mensagem.sucesso
                                    ? "compra-message success"
                                    : "compra-message error"
                            }
                        >

                            <strong>

                                {mensagem.sucesso
                                    ? "✓"
                                    : "✕"
                                }

                            </strong>


                            {mensagem.texto}

                        </span>

                    )}


                    {/* ==================================
                        BOTÃO
                    ================================== */}

                    <button
                        className="confirmar-compra"
                        type="submit"
                        disabled={loading}
                    >

                        {loading
                            ? "Processando..."
                            : "Confirmar compra"
                        }

                    </button>

                </form>


            </div>

        </div>

    );

}


export default CompraProcesso;