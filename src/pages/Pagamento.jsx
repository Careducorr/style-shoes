import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Pagamento.css";


function AguardandoPagamento() {

    const navigate = useNavigate();


    // ==================================================
    // VERIFICAR LOGIN
    // ==================================================

    useEffect(() => {

        const token =
            localStorage.getItem("token");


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
                            "/aguardando-pagamento"
                    }
                }
            );

        }

    }, [navigate]);


    // ==================================================
    // RENDER
    // ==================================================

    return (

        <div className="pagamento-container">

            <div className="pagamento-card">

                <h1>
                    Acompanhamento da compra
                </h1>


                <p className="compra-subtitulo">

                    Acompanhe o status da sua compra.

                </p>


                {/* ==================================
                    STATUS
                ================================== */}

                <div className="status-compra">


                    {/* COMPRA CADASTRADA */}

                    <div className="status-item ativo">

                        <div className="status-circulo">
                            ✓
                        </div>

                        <span>
                            Compra cadastrada
                        </span>

                    </div>


                    <div className="status-linha ativo">
                    </div>


                    {/* AGUARDANDO PAGAMENTO */}

                    <div className="status-item atual">

                        <div className="status-circulo">
                            2
                        </div>

                        <span>
                            Aguardando pagamento
                        </span>

                    </div>


                    <div className="status-linha">
                    </div>


                    {/* PAGAMENTO PROCESSADO */}

                    <div className="status-item">

                        <div className="status-circulo">
                            3
                        </div>

                        <span>
                            Pagamento processado
                        </span>

                    </div>


                    <div className="status-linha">
                    </div>


                    {/* PRODUTO ENVIADO */}

                    <div className="status-item">

                        <div className="status-circulo">
                            4
                        </div>

                        <span>
                            Produto enviado
                        </span>

                    </div>

                </div>


                {/* ==================================
                    AVISO
                ================================== */}

                <div className="aviso-ficticio">

                    <div className="aviso-icone">
                        ℹ
                    </div>


                    <div>

                        <h2>
                            Aviso importante
                        </h2>


                        <p>

                            Todas as compras realizadas
                            nesta aplicação são
                            <strong> fictícias</strong>.

                            Não é necessário realizar
                            nenhum pagamento real.

                        </p>


                        <p>

                            Esta página faz parte de um
                            projeto acadêmico desenvolvido
                            para demonstrar os poderes do react em um desenvolvimento.

                        </p>

                    </div>

                </div>


                {/* ==================================
                    VOLTAR
                ================================== */}

                <button
                    className="voltar-inicio"
                    onClick={() =>
                        navigate("/")
                    }
                >

                    Voltar para o início

                </button>

            </div>

        </div>

    );

}


export default AguardandoPagamento;