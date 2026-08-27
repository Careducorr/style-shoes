import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./CadastroUsuario.css";
import { Eye, EyeOff } from "lucide-react";

function CadastroUsuario() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const [mensagem, setMensagem] = useState("");
    const [tipoMensagem, setTipoMensagem] = useState("");


    // ==================================================
    // CADASTRAR USUÁRIO
    // ==================================================

    async function handleSubmit(event) {

        event.preventDefault();

        setMensagem("");
        setTipoMensagem("");


        try {

            const resposta = await fetch(
                "https://api-e-commerce-rjeo.onrender.com/usuario/cadastro-cliente",
                {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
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

                    setTipoMensagem(
                        "erro"
                    );

                    return;

                }


                // ==============================================
                // OUTROS ERROS
                // ==============================================

                setMensagem(
                    dados.mensagem ||
                    "Não foi possível cadastrar o usuário."
                );

                setTipoMensagem(
                    "erro"
                );

                return;

            }


            // ==================================================
            // SUCESSO
            // ==================================================

            if (dados.sucesso) {

                // Envia a mensagem para a tela de login
                navigate(
                    "/login",
                    {
                        replace: true,

                        state: {
                            mensagemCadastro:
                                "Usuário cadastrado com sucesso! ✓"
                        }
                    }
                );

            }


        } catch (erro) {

            console.error(
                "Erro ao cadastrar usuário:",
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


            <div className="register-card">


                <h1>
                    Criar Conta
                </h1>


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
                        BOTÃO
                    ================================================== */}

                    <button type="submit">
                        Cadastrar
                    </button>


                </form>


                {/* ==================================================
                    LOGIN
                ================================================== */}

                <span>

                    Já possui conta?

                    <Link to="/login">
                        {" "}Entrar
                    </Link>

                </span>


            </div>

        </div>

    );

}


export default CadastroUsuario;