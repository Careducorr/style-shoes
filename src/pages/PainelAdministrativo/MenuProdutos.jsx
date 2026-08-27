import {
  useEffect,
  useRef,
  useState
} from "react";
import BotaoVoltarPainel from "./BotaoVoltarPainel";
import "./MenuProdutos.css";
import ListaProdutos from "../../components/MenuProdutoComponents/ListaProdutos";
import CadastrarProduto from "../../components/MenuProdutoComponents/CadastrarProduto";
import EditarProduto from "../../components/MenuProdutoComponents/EditarProduto";
import DeletarProduto from "../../components/MenuProdutoComponents/DeletarProduto";

function MenuProdutos() {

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

      <div className="cabecalho-menu-produtos">


          <BotaoVoltarPainel />

        <h1 className="titulo-menu-produtos">

          Gerenciamento de Produtos

        </h1>

      </div>


      {/* ==================================================
          MENU DE PRODUTOS
      ================================================== */}

      <div className="produtos-menu">


        {/* ==================================================
            LISTAR PRODUTOS
        ================================================== */}

        <button
          className={`produto-opcao ${
            opcaoSelecionada === "listar"
              ? "produto-opcao-ativa"
              : ""
          }`}
          onClick={() =>
            setOpcaoSelecionada("listar")
          }
        >

          <span className="produto-icone">
            📋
          </span>


          <span className="produto-titulo">
            Produtos Cadastrados
          </span>


          <span className="produto-descricao">
            Visualize todos os produtos cadastrados.
          </span>

        </button>


        {/* ==================================================
            CADASTRAR PRODUTO
        ================================================== */}

        <button
          className={`produto-opcao ${
            opcaoSelecionada === "cadastrar"
              ? "produto-opcao-ativa"
              : ""
          }`}
          onClick={() =>
            setOpcaoSelecionada("cadastrar")
          }
        >

          <span className="produto-icone">
            ➕
          </span>


          <span className="produto-titulo">
            Cadastrar Produto
          </span>


          <span className="produto-descricao">
            Cadastre novos produtos na loja.
          </span>

        </button>


        {/* ==================================================
            EDITAR PRODUTO
        ================================================== */}

        <button
          className={`produto-opcao ${
            opcaoSelecionada === "editar"
              ? "produto-opcao-ativa"
              : ""
          }`}
          onClick={() =>
            setOpcaoSelecionada("editar")
          }
        >

          <span className="produto-icone">
            ✏️
          </span>


          <span className="produto-titulo">
            Editar Produto
          </span>


          <span className="produto-descricao">
            Edite um produto já cadastrado.
          </span>

        </button>


        {/* ==================================================
            DELETAR PRODUTO
        ================================================== */}

        <button
          className={`produto-opcao ${
            opcaoSelecionada === "deletar"
              ? "produto-opcao-ativa"
              : ""
          }`}
          onClick={() =>
            setOpcaoSelecionada("deletar")
          }
        >

          <span className="produto-icone">
            🗑️
          </span>


          <span className="produto-titulo">
            Deletar Produto
          </span>


          <span className="produto-descricao">
            Remova um produto cadastrado.
          </span>

        </button>


      </div>


      {/* ==================================================
          CONTEÚDO DA OPÇÃO SELECIONADA
      ================================================== */}

      <div
        className="produtos-conteudo"
        ref={conteudoRef}
      >


        {/* ==================================================
            LISTAR
        ================================================== */}

        {opcaoSelecionada === "listar" && (

          <ListaProdutos
            setOpcaoSelecionada={
              setOpcaoSelecionada
            }
          />

        )}

        {opcaoSelecionada === "cadastrar" && (

          <CadastrarProduto
            setOpcaoSelecionada={
              setOpcaoSelecionada
            }
          />

        )}


  {opcaoSelecionada === "editar" && (

    <EditarProduto />

  )}

   {opcaoSelecionada === "deletar" && (

    <DeletarProduto />

  )}


      </div>

    </>

  );

}


export default MenuProdutos;