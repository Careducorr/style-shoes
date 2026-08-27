import { useState, useEffect } from "react";
import "./Produtos.css";
import ProductList from "../components/ProductList/ProductList";
import { Search, X } from "lucide-react";

function Produtos() {

  // ==================================================
  // ESTADOS
  // ==================================================

  const [menuPesquisaAberto, setMenuPesquisaAberto] =
    useState(false);

  const [pesquisa, setPesquisa] =
    useState("");

  const [produtosPesquisados, setProdutosPesquisados] =
    useState(null);


  // ==================================================
  // FECHAR COM ESC
  // ==================================================

  useEffect(() => {

    function fecharComEsc(event) {

      if (event.key === "Escape") {

        setMenuPesquisaAberto(false);

      }

    }


    document.addEventListener(
      "keydown",
      fecharComEsc
    );


    return () => {

      document.removeEventListener(
        "keydown",
        fecharComEsc
      );

    };

  }, []);


  // ==================================================
  // PESQUISA EM TEMPO REAL
  // ==================================================

  function alterarPesquisa(event) {

    const texto = event.target.value;

    setPesquisa(texto);

  }


  // ==================================================
  // FECHAR COM ENTER
  // ==================================================

  function fecharComEnter(event) {

    if (event.key === "Enter") {

      event.preventDefault();

      setMenuPesquisaAberto(false);

    }

  }


  // ==================================================
  // LIMPAR PESQUISA
  // ==================================================

  function limparPesquisa() {

    setPesquisa("");

    setProdutosPesquisados(null);

  }


  // ==================================================
  // ABRIR MENU
  // ==================================================

  function abrirMenuPesquisa() {

    setMenuPesquisaAberto(true);

  }


  // ==================================================
  // FECHAR MENU
  // ==================================================

  function fecharMenuPesquisa() {

    setMenuPesquisaAberto(false);

  }


  // ==================================================
  // RENDER
  // ==================================================

  return (

    <div className="produtos-page">


      {/* ==================================================
          BANNER
      ================================================== */}

      <div className="Banner">

        <h1>
          Encontre seu próximo tênis
        </h1>


        {/* ==================================================
            BOTÃO DA PESQUISA
        ================================================== */}

        <button
          className="botao-pesquisa"
          type="button"
          onClick={
            menuPesquisaAberto
              ? fecharMenuPesquisa
              : abrirMenuPesquisa
          }
          aria-label={
            menuPesquisaAberto
              ? "Fechar pesquisa"
              : "Abrir pesquisa"
          }
        >

          {menuPesquisaAberto
            ? <X size={22} />
            : <Search size={22} />
          }

        </button>

      </div>


      {/* ==================================================
          OVERLAY
      ================================================== */}

      {menuPesquisaAberto && (

        <div
          className="overlay-pesquisa"
          onClick={fecharMenuPesquisa}
        />

      )}


      {/* ==================================================
          MENU LATERAL
      ================================================== */}

      <aside
        className={`menu-pesquisa ${
          menuPesquisaAberto
            ? "aberto"
            : ""
        }`}
      >


        {/* ==================================================
            CABEÇALHO
        ================================================== */}

        <div className="menu-pesquisa-header">

          <h2>
            Pesquisar
          </h2>


          <button
            type="button"
            onClick={fecharMenuPesquisa}
            aria-label="Fechar pesquisa"
          >

            <X size={22} />

          </button>

        </div>


        {/* ==================================================
            CAMPO DE PESQUISA
        ================================================== */}

        <div className="campo-pesquisa">

          <Search size={19} />


          <input
            type="text"
            placeholder="Digite o nome do tênis..."
            value={pesquisa}
            onChange={alterarPesquisa}
            onKeyDown={fecharComEnter}
            autoFocus={menuPesquisaAberto}
          />

        </div>


        {/* ==================================================
            TEXTO DE PESQUISA
        ================================================== */}

        {pesquisa.trim() && (

          <p className="texto-pesquisa">

            Pesquisando por:
            {" "}

            <strong>
              {pesquisa}
            </strong>

          </p>

        )}


        {/* ==================================================
            BOTÃO LIMPAR
        ================================================== */}

        {pesquisa.trim() && (

          <button
            className="botao-limpar-pesquisa"
            type="button"
            onClick={limparPesquisa}
          >

            Limpar pesquisa

          </button>

        )}

      </aside>


      {/* ==================================================
          LISTA DE PRODUTOS
      ================================================== */}

      <ProductList
        pesquisa={pesquisa}
        produtosPesquisados={produtosPesquisados}
      />

    </div>

  );

}

export default Produtos;