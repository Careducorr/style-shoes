import {
  useEffect,
  useRef,
  useState
} from "react";
import ListaMarcas from "../../components/MenuMarcaComponents/ListaMarcas";
import CadastrarMarca from "../../components/MenuMarcaComponents/CadastrarMarca";
import EditarMarca from "../../components/MenuMarcaComponents/EditarMarca";
import DeletarMarca from "../../components/MenuMarcaComponents/DeletarMarca";
import BotaoVoltarPainel from "./BotaoVoltarPainel";

import "./MenuMarcas.css";
import BotaoVoltar from "../../components/MenuMarcaComponents/BotaoVoltar";


function MenuMarcas() {

  // ==================================================
  // OPÇÃO SELECIONADA
  // ==================================================

  const [
    opcaoSelecionada,
    setOpcaoSelecionada
  ] = useState(null);


  // ==================================================
  // REFERÊNCIA DO CONTEÚDO
  // ==================================================

  const conteudoRef = useRef(null);


  // ==================================================
  // SCROLL PARA O COMPONENTE SELECIONADO
  // ==================================================

  useEffect(() => {

    if (
      opcaoSelecionada !== null &&
      conteudoRef.current
    ) {

      conteudoRef.current.scrollIntoView({

        behavior: "smooth",

        block: "start"

      });

    }

  }, [opcaoSelecionada]);


  return (

    <>

      {/* ==================================================
          CABEÇALHO
      ================================================== */}

      <div className="cabecalho-menu-marcas">

        <BotaoVoltarPainel />


        <h1 className="titulo-menu-marcas">
          Gerenciamento de Marcas
        </h1>

      </div>


      {/* ==================================================
          MENU DE MARCAS
      ================================================== */}

      <div className="marcas-menu">


        {/* ==================================================
            LISTAR MARCAS
        ================================================== */}

        <button
          className={`marca-opcao ${opcaoSelecionada === "listar"
              ? "marca-opcao-ativa"
              : ""
            }`}
          onClick={() =>
            setOpcaoSelecionada("listar")
          }
        >

          <span className="marca-icone">
            📋
          </span>

          <span className="marca-titulo">
            Marcas Cadastradas
          </span>

          <span className="marca-descricao">
            Visualize todas as marcas cadastradas.
          </span>

        </button>


        {/* ==================================================
            CADASTRAR MARCA
        ================================================== */}

        <button
          className={`marca-opcao ${opcaoSelecionada === "cadastrar"
              ? "marca-opcao-ativa"
              : ""
            }`}
          onClick={() =>
            setOpcaoSelecionada("cadastrar")
          }
        >

          <span className="marca-icone">
            ➕
          </span>

          <span className="marca-titulo">
            Cadastrar Marca
          </span>

          <span className="marca-descricao">
            Cadastre uma nova marca.
          </span>

        </button>


        {/* ==================================================
            EDITAR MARCA
        ================================================== */}

        <button
          className={`marca-opcao ${opcaoSelecionada === "editar"
              ? "marca-opcao-ativa"
              : ""
            }`}
          onClick={() =>
            setOpcaoSelecionada("editar")
          }
        >

          <span className="marca-icone">
            ✏️
          </span>

          <span className="marca-titulo">
            Editar Marca
          </span>

          <span className="marca-descricao">
            Edite uma marca já cadastrada.
          </span>

        </button>


        {/* ==================================================
            DELETAR MARCA
        ================================================== */}

        <button
          className={`marca-opcao ${opcaoSelecionada === "deletar"
              ? "marca-opcao-ativa"
              : ""
            }`}
          onClick={() =>
            setOpcaoSelecionada("deletar")
          }
        >

          <span className="marca-icone">
            🗑️
          </span>

          <span className="marca-titulo">
            Deletar Marca
          </span>

          <span className="marca-descricao">
            Remova uma marca cadastrada.
          </span>

        </button>


      </div>


      {/* ==================================================
          CONTEÚDO DA OPÇÃO SELECIONADA
      ================================================== */}

      <div
        className="marcas-conteudo"
        ref={conteudoRef}
      >

        {/* ==================================================
            LISTAR
        ================================================== */}

        {opcaoSelecionada === "listar" && (

          <ListaMarcas
            setOpcaoSelecionada={
              setOpcaoSelecionada
            }
          />

        )}


        {/* ==================================================
            CADASTRAR
        ================================================== */}

        {opcaoSelecionada === "cadastrar" && (

          <CadastrarMarca
            setOpcaoSelecionada={
              setOpcaoSelecionada
            }
          />

        )}


        {/* ==================================================
            EDITAR
        ================================================== */}

        {opcaoSelecionada === "editar" && (

          <EditarMarca
            setOpcaoSelecionada={
              setOpcaoSelecionada
            }
          />

        )}


        {/* ==================================================
            DELETAR
        ================================================== */}

        {opcaoSelecionada === "deletar" && (

          <DeletarMarca
            setOpcaoSelecionada={
              setOpcaoSelecionada
            }
          />

        )}

      </div>

      {opcaoSelecionada !== null && (

        <div className="container-botao-fechar">

          <BotaoVoltar
            setOpcaoSelecionada={setOpcaoSelecionada}
          />

        </div>

      )}

    </>

  );

}


export default MenuMarcas;