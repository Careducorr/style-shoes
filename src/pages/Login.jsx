import { useState } from "react";
import "./Login.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";


function Login() {

  const navigate = useNavigate();

  const location = useLocation();


  // ==================================================
  // DADOS DO LOGIN
  // ==================================================

  const [loginData, setLoginData] = useState({

    email: "",
    senha: ""

  });


  // ==================================================
  // MOSTRAR / OCULTAR SENHA
  // ==================================================

  const [showPassword, setShowPassword] =
    useState(false);


  // ==================================================
  // ROTA PARA VOLTAR APÓS O LOGIN
  // ==================================================

  const voltarPara =
    location.state?.voltarPara ||
    "/";


  // ==================================================
  // ALTERAR CAMPOS
  // ==================================================

  function handleChange(event) {

    const {
      name,
      value
    } = event.target;


    setLoginData({

      ...loginData,

      [name]: value

    });

  }


  // ==================================================
  // FAZER LOGIN
  // ==================================================

  async function handleSubmit(event) {

    event.preventDefault();


    try {

      // ==============================================
      // REQUEST PARA API
      // ==============================================

      const resposta =
        await fetch(
          "https://api-e-commerce-rjeo.onrender.com/usuario/entrar",
          {

            method: "POST",

            headers: {

              "Content-Type":
                "application/json"

            },

            body:
              JSON.stringify({

                email:
                  loginData.email,

                senha:
                  loginData.senha

              })

          }
        );


      // ==============================================
      // CONVERTER RESPOSTA
      // ==============================================

      const dados =
        await resposta.json();


      // ==============================================
      // VERIFICAR LOGIN
      // ==============================================

      if (!resposta.ok) {

        alert(

          dados.mensagem ||
          "E-mail ou senha incorretos!"

        );

        return;

      }


      // ==============================================
      // VERIFICAR TOKEN
      // ==============================================

      if (!dados.token) {

        alert(
          "Login realizado, mas o token não foi recebido."
        );

        return;

      }


      // ==============================================
      // SALVAR JWT
      // ==============================================

      localStorage.setItem(

        "token",

        dados.token

      );


      // ==============================================
      // SALVAR USUÁRIO
      // ==============================================

      if (dados.usuario) {

        localStorage.setItem(

          "usuarioLogado",

          JSON.stringify(
            dados.usuario
          )

        );

      }


      // ==============================================
      // AVISAR O HEADER
      // ==============================================

      window.dispatchEvent(

        new Event(
          "usuarioLogado"
        )

      );



      // ==============================================
      // VOLTAR PARA A PÁGINA ANTERIOR
      // ==============================================

      navigate(

        voltarPara,

        {
          replace: true
        }

      );


    } catch (erro) {

      console.error(
        "Erro no login:",
        erro
      );


      alert(
        "Erro ao conectar com a API."
      );

    }

  }


  // ==================================================
  // RENDER
  // ==================================================

  return (

    <div className="login-container">

      <div className="login-card">


        {/* ==========================================
            TÍTULO
        ========================================== */}

        <h1>
          Entrar
        </h1>


        <p>
          Faça login para continuar suas compras.
        </p>


        {/* ==========================================
            FORMULÁRIO
        ========================================== */}

        <form
          className="login-form"
          onSubmit={
            handleSubmit
          }
        >


          {/* ========================================
              E-MAIL
          ======================================== */}

          <input
            type="email"
            name="email"
            placeholder="E-mail"
            value={
              loginData.email
            }
            onChange={
              handleChange
            }
            required
          />


          {/* ========================================
              SENHA
          ======================================== */}

          <div className="password-container">

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }

              name="senha"

              placeholder="Senha"

              value={
                loginData.senha
              }

              onChange={
                handleChange
              }

              required
            />


            {/* ======================================
                MOSTRAR / OCULTAR SENHA
            ====================================== */}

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

                <EyeOff
                  size={22}
                />

              ) : (

                <Eye
                  size={22}
                />

              )}

            </button>

          </div>


          {/* ========================================
              BOTÃO ENTRAR
          ======================================== */}

          <button
            type="submit"
          >

            Entrar

          </button>


        </form>


        {/* ==========================================
            CADASTRO
        ========================================== */}

        <span>

          Não possui uma conta?

          <Link to="/cadastro">

            {" "}
            Cadastre-se

          </Link>

        </span>


      </div>

    </div>

  );

}


export default Login;