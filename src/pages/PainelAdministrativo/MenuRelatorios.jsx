/* ==================================================
   IMPORTAÇÕES
================================================== */

import {
  useEffect,
  useRef,
  useState
} from "react";

import BotaoVoltarPainel from "./BotaoVoltarPainel";
import "./MenuRelatorios.css";


function MenuRelatorios() {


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

      <div className="cabecalho-menu-relatorios">


        <BotaoVoltarPainel />


        <h1 className="titulo-menu-relatorios">

          Relatórios

        </h1>


      </div>


      {/* ==================================================
          MENU DE RELATÓRIOS
      ================================================== */}

      <div className="relatorios-menu">


        {/* ==================================================
            RELATÓRIO DE ESTOQUE
        ================================================== */}

        <button
          className={`relatorio-opcao ${opcaoSelecionada === "estoque"
              ? "relatorio-opcao-ativa"
              : ""
            }`}
          onClick={() =>
            setOpcaoSelecionada("estoque")
          }
        >

          <span className="relatorio-icone">
            📦
          </span>


          <span className="relatorio-titulo">
            Relatório de Estoque
          </span>


          <span className="relatorio-descricao">
            Consulte os produtos e suas respectivas quantidades em estoque.
          </span>

        </button>


        {/* ==================================================
            RELATÓRIO DE CLIENTES
        ================================================== */}

        <button
          className={`relatorio-opcao ${opcaoSelecionada === "clientes"
              ? "relatorio-opcao-ativa"
              : ""
            }`}
          onClick={() =>
            setOpcaoSelecionada("clientes")
          }
        >

          <span className="relatorio-icone">
            👥
          </span>


          <span className="relatorio-titulo">
            Relatório de Clientes
          </span>


          <span className="relatorio-descricao">
            Consulte os clientes cadastrados e suas informações.
          </span>

        </button>


        {/* ==================================================
            RELATÓRIO DE COMPRAS
        ================================================== */}

        <button
          className={`relatorio-opcao ${opcaoSelecionada === "compras"
              ? "relatorio-opcao-ativa"
              : ""
            }`}
          onClick={() =>
            setOpcaoSelecionada("compras")
          }
        >

          <span className="relatorio-icone">
            🛒
          </span>


          <span className="relatorio-titulo">
            Relatório de Compras
          </span>


          <span className="relatorio-descricao">
            Consulte as compras realizadas pelos clientes.
          </span>

        </button>


      </div>


      {/* ==================================================
          CONTEÚDO
          COMPONENTES SERÃO ADICIONADOS DEPOIS
      ================================================== */}

      <div
        className="relatorios-conteudo"
        ref={conteudoRef}
      >

        {opcaoSelecionada === "estoque" && (

          <div className="em-desenvolvimento">

            <h2>
              Em desenvolvimento
            </h2>

            <p>
              A funcionalidade relatórios
              estará disponível em breve.
            </p>

            <img
              src="https://i.pinimg.com/originals/45/f1/55/45f155a90c1e96e7ee38ae3655ed0b4a.gif"
              alt="Funcionalidade em desenvolvimento"
            />

          </div>

        )}


        {opcaoSelecionada === "clientes" && (

          <div className="em-desenvolvimento">

            <h2>
              Em desenvolvimento
            </h2>

            <p>
              A funcionalidade de relatórios
              estará disponível em breve.
            </p>

            <img
              src="https://i.pinimg.com/originals/45/f1/55/45f155a90c1e96e7ee38ae3655ed0b4a.gif"
              alt="Funcionalidade em desenvolvimento"
            />

          </div>

        )}


        {opcaoSelecionada === "compras" && (

          <div className="em-desenvolvimento">

            <h2>
              Em desenvolvimento
            </h2>

            <p>
              A funcionalidade de relatórios
              estará disponível em breve.
            </p>

            <img
              src="https://i.pinimg.com/originals/45/f1/55/45f155a90c1e96e7ee38ae3655ed0b4a.gif"
              alt="Funcionalidade em desenvolvimento"
            />

          </div>

        )}

      </div>


    </>

  );

}


export default MenuRelatorios;