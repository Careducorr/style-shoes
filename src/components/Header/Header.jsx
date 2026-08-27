import { Link, useNavigate } from "react-router-dom";
import "./Header.css";
import { useState, useEffect, useRef } from "react";
import logo from "../../assets/logo-escuro.png"

function Header() {

  // ==================================================
  // NAVEGAÇÃO
  // ==================================================

  const navigate = useNavigate();


  // ==================================================
  // USUÁRIO LOGADO
  // ==================================================

  const [usuario, setUsuario] = useState(null);


  // ==================================================
  // MENU DO USUÁRIO
  // ==================================================

  const [menuAberto, setMenuAberto] = useState(false);


  // ==================================================
  // REFERÊNCIA DO MENU
  // ==================================================

  const menuRef = useRef(null);


  // ==================================================
  // QUANTIDADE DO CARRINHO
  // ==================================================

  const [quantidadeCarrinho, setQuantidadeCarrinho] =
    useState(0);


  // ==================================================
  // CARREGAR USUÁRIO DO LOCAL STORAGE
  // ==================================================

  function carregarUsuario() {

    const usuarioSalvo =
      localStorage.getItem("usuarioLogado");


    // ================================================
    // NÃO EXISTE USUÁRIO
    // ================================================

    if (
      !usuarioSalvo ||
      usuarioSalvo === "undefined" ||
      usuarioSalvo === "null"
    ) {

      setUsuario(null);

      return;

    }


    // ================================================
    // CONVERTER JSON
    // ================================================

    try {

      const usuarioConvertido =
        JSON.parse(usuarioSalvo);


      setUsuario(
        usuarioConvertido
      );

    } catch (erro) {

      console.error(
        "Erro ao ler usuário do localStorage:",
        erro
      );


      localStorage.removeItem(
        "usuarioLogado"
      );


      setUsuario(null);

    }

  }


  // ==================================================
  // CARREGAR USUÁRIO
  // ==================================================

  useEffect(() => {

    // Carrega ao abrir a aplicação

    carregarUsuario();


    // Escuta login realizado

    window.addEventListener(
      "usuarioLogado",
      carregarUsuario
    );


    // Escuta logout

    window.addEventListener(
      "usuarioDeslogado",
      carregarUsuario
    );


    return () => {

      window.removeEventListener(
        "usuarioLogado",
        carregarUsuario
      );


      window.removeEventListener(
        "usuarioDeslogado",
        carregarUsuario
      );

    };

  }, []);


  // ==================================================
  // FECHAR MENU AO CLICAR FORA
  // ==================================================

  useEffect(() => {

    function handleClickFora(event) {

      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {

        setMenuAberto(false);

      }

    }


    document.addEventListener(
      "mousedown",
      handleClickFora
    );


    return () => {

      document.removeEventListener(
        "mousedown",
        handleClickFora
      );

    };

  }, []);


  // ==================================================
  // ATUALIZAR QUANTIDADE DO CARRINHO
  // ==================================================

  useEffect(() => {

    function atualizarQuantidade() {

      const carrinhoSalvo =
        localStorage.getItem("carrinho");


      if (
        !carrinhoSalvo ||
        carrinhoSalvo === "undefined"
      ) {

        setQuantidadeCarrinho(0);

        return;

      }


      try {

        const carrinho =
          JSON.parse(carrinhoSalvo);


        if (Array.isArray(carrinho)) {

          setQuantidadeCarrinho(
            carrinho.length
          );

        } else {

          setQuantidadeCarrinho(0);

        }

      } catch (erro) {

        console.error(
          "Erro ao ler carrinho:",
          erro
        );


        setQuantidadeCarrinho(0);

      }

    }


    // Executa ao carregar

    atualizarQuantidade();


    // Escuta alterações

    window.addEventListener(
      "carrinhoAtualizado",
      atualizarQuantidade
    );


    return () => {

      window.removeEventListener(
        "carrinhoAtualizado",
        atualizarQuantidade
      );

    };

  }, []);


  // ==================================================
  // LOGOUT
  // ==================================================

  function handleLogout() {

    // ================================================
    // REMOVE JWT
    // ================================================

    localStorage.removeItem(
      "token"
    );


    // ================================================
    // REMOVE USUÁRIO
    // ================================================

    localStorage.removeItem(
      "usuarioLogado"
    );


    // ================================================
    // ATUALIZA HEADER
    // ================================================

    setUsuario(null);


    // ================================================
    // FECHA MENU
    // ================================================

    setMenuAberto(false);


    // ================================================
    // AVISA OUTROS COMPONENTES
    // ================================================

    window.dispatchEvent(
      new Event(
        "usuarioDeslogado"
      )
    );


    // ================================================
    // VOLTA PARA A PÁGINA INICIAL
    // ================================================

    navigate(
      "/",
      {
        replace: true
      }
    );

  }


  // ==================================================
  // RENDER
  // ==================================================

  return (

    <header className="header">


      {/* ==========================================
          LOGO
      ========================================== */}

      <div className="logo">

        <Link to="/">
            <img
    src={logo}
    alt="Style Shoes"
    className="logo-img"
  />

           Style Shoes
        </Link>

      </div>


      {/* ==========================================
          MENU
      ========================================== */}

      <nav className="menu">


        <Link to="/produtos">
          Produtos
        </Link>


        {/* ==========================================
            CARRINHO
        ========================================== */}

        <Link
          to="/carrinho"
          className="cart-link"
        >

          Carrinho

          {quantidadeCarrinho > 0 && (

            <span className="cart-count">

              {quantidadeCarrinho}

            </span>

          )}

        </Link>


        {/* ==========================================
            USUÁRIO
        ========================================== */}

        {usuario ? (

          <div
            className="user-menu"
            ref={menuRef}
          >

            <button
              className="welcome"
              onClick={() =>
                setMenuAberto(
                  !menuAberto
                )
              }
            >

              <span>
                Olá, {usuario.nome}
              </span>


              {usuario.foto && (

                <img
                  src={usuario.foto}
                  alt="Foto do usuário"
                  className="user-photo"
                />

              )}


              <span>
                ▼
              </span>

            </button>


            {/* ======================================
                DROPDOWN
            ====================================== */}

            {menuAberto && (

              <div className="dropdown">


                <Link
                  to="/perfil"
                  onClick={() =>
                    setMenuAberto(false)
                  }
                >
                  Perfil
                </Link>


                <Link
                  to="/compras"
                  onClick={() =>
                    setMenuAberto(false)
                  }
                >
                  Minhas compras
                </Link>


                <button
                  onClick={handleLogout}
                >
                  Sair
                </button>


              </div>

            )}

          </div>

        ) : (

          <Link to="/login">
            Login
          </Link>

        )}


        {/* ==========================================
    PAINEL ADMINISTRATIVO
========================================== */}

{usuario && usuario.acesso === "admin" && (

  <div className="header-painel-administrativo">

    <Link to="/painel-administrativo">

      <span className="painel-titulo">
        Painel
      </span>

      <span className="painel-subtitulo">
        Administrativo
      </span>

    </Link>

  </div>

)}

      </nav>

    </header>

  );

}


export default Header;