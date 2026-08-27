import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./CadastrarAdmin.css";
import { Eye, EyeOff } from "lucide-react";
import BotaoVoltarPainel from "./BotaoVoltarPainel";

function CadastroAdmin() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const [mensagem, setMensagem] = useState("");
    const [tipoMensagem, setTipoMensagem] = useState("");


    // ==================================================
    // CADASTRAR ADMINISTRADOR
    // ==================================================

    async function handleSubmit(event) {

        event.preventDefault();

        setMensagem("");
        setTipoMensagem("");


        // ==================================================
        // RECUPERAR JWT
        // ==================================================

        const token = localStorage.getItem("token");


        // ==================================================
        // VERIFICAR JWT
        // ==================================================

        if (!token) {

            setMensagem(
                "Sessão expirada. Faça login novamente."
            );

            setTipoMensagem("erro");

            return;

        }


        try {

            // ==================================================
            // REQUISIÇÃO PARA API
            // ==================================================

            const resposta = await fetch(
                "https://api-e-commerce-rjeo.onrender.com/usuario/cadastro-admin",
                {

                    method: "POST",

                    headers: {

                        "Content-Type": "application/json",

                        // JWT
                        "Authorization": `Bearer ${token}`

                    },

                    body: JSON.stringify({

                        nome: name,

                        email: email,

                        senha: password

                    })

                }
            );


            const dados = await resposta.json();


            // ==================================================
            // ERRO
            // ==================================================

            if (!resposta.ok) {

                const erroApi =
                    dados.erro?.toLowerCase() || "";


                // ==============================================
                // E-MAIL JÁ CADASTRADO
                // ==============================================

                if (
                    erroApi.includes("email_unique")
                ) {

                    setMensagem(
                        "E-mail já cadastrado!"
                    );

                    setTipoMensagem("erro");

                    return;

                }


                // ==============================================
                // TOKEN INVÁLIDO / EXPIRADO
                // ==============================================

                if (
                    resposta.status === 401
                ) {

                    setMensagem(
                        "Sessão expirada. Faça login novamente."
                    );

                    setTipoMensagem("erro");

                    // Remove o token inválido
                    localStorage.removeItem("token");

                    return;

                }


                // ==============================================
                // SEM PERMISSÃO
                // ==============================================

                if (
                    resposta.status === 403
                ) {

                    setMensagem(
                        "Você não possui permissão para cadastrar administradores."
                    );

                    setTipoMensagem("erro");

                    return;

                }


                // ==============================================
                // OUTROS ERROS
                // ==============================================

                setMensagem(
                    dados.mensagem ||
                    "Não foi possível cadastrar o administrador."
                );

                setTipoMensagem("erro");

                return;

            }


            // ==================================================
            // SUCESSO
            // ==================================================

            if (dados.sucesso) {

                navigate(
                    "/painel-administrativo",
                    {
                        replace: true,

                        state: {

                            mensagemCadastro:
                                "Administrador cadastrado com sucesso! ✓"

                        }
                    }
                );

            }


        } catch (erro) {

            console.error(
                "Erro ao cadastrar administrador:",
                erro
            );


            setMensagem(
                "Erro ao conectar com a API."
            );

            setTipoMensagem("erro");

        }

    }


    // ==================================================
    // RENDER
    // ==================================================

    return (

        <>
            <div className="botao-voltar">
            <BotaoVoltarPainel />
            </div>


            <div className="register-container">




                {/* ==================================================
                    MENSAGEM
                ================================================== */}

                {mensagem && (

                    <div
                        className={`register-message ${tipoMensagem}`}
                    >

                        {mensagem}

                    </div>

                )}


                {/* ==================================================
                    CARD
                ================================================== */}

                <div className="register-card">


                    <h1>
                        Criar Conta Administrador
                    </h1>


                    {/* ==================================================
                        FORMULÁRIO
                    ================================================== */}

                    <form
                        className="register-form"
                        onSubmit={handleSubmit}
                    >


                        {/* ==================================================
                            NOME
                        ================================================== */}

                        <input
                            type="text"
                            placeholder="Nome"
                            value={name}
                            onChange={(e) =>
                                setName(e.target.value)
                            }
                            required
                        />


                        {/* ==================================================
                            E-MAIL
                        ================================================== */}

                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            required
                        />


                        {/* ==================================================
                            SENHA
                        ================================================== */}

                        <div className="password-container">

                            <input
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                placeholder="Senha"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                required
                            />


                            <button
                                type="button"
                                className="show-password"
                                onClick={() =>
                                    setShowPassword(
                                        !showPassword
                                    )
                                }
                            >

                                {showPassword ? (
                                    <EyeOff size={22} />
                                ) : (
                                    <Eye size={22} />
                                )}

                            </button>

                        </div>


                        {/* ==================================================
                            BOTÃO CADASTRAR
                        ================================================== */}

                        <button type="submit">

                            Cadastrar

                        </button>


                    </form>


                    {/* ==================================================
                        LOGIN
                    ================================================== */}


                </div>

            </div>

        </>

    );

}


export default CadastroAdmin;