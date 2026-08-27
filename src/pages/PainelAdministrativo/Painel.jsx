import { Link } from "react-router-dom";
import "./Painel.css";

function PainelAdministrativo() {

  return (

    <main className="painel-administrativo">

      <h1 className="titulo-pagina">
        Painel Administrativo
      </h1>


      <div className="painel-menu">


        {/* ==========================================
            CADASTRAR MARCA
        ========================================== */}

        <Link
          to="/painel-administrativo/marcas"
          className="painel-opcao"
        >

          <span className="painel-icone">
            🏷️
          </span>

          <span className="painel-opcao-titulo">
            Cadastrar Marca
          </span>

          <span className="painel-opcao-descricao">
            Cadastre e gerencie as marcas dos produtos.
          </span>

        </Link>


        {/* ==========================================
            CADASTRAR PRODUTO
        ========================================== */}

        <Link
          to="/painel-administrativo/produtos"
          className="painel-opcao"
        >

          <span className="painel-icone">
            👟
          </span>

          <span className="painel-opcao-titulo">
            Cadastrar Produto
          </span>

          <span className="painel-opcao-descricao">
            Cadastre novos produtos na loja.
          </span>

          <span className="painel-opcao-descricao">
            Gerencie produtos cadastrados.
          </span>

        </Link>


        {/* ==========================================
            RELATÓRIOS
        ========================================== */}

        <Link
          to="/painel-administrativo/relatorios"
          className="painel-opcao"
        >

          <span className="painel-icone">
            📊
          </span>

          <span className="painel-opcao-titulo">
            Relatórios
          </span>

          <span className="painel-opcao-descricao">
            Consulte os relatórios administrativos.
          </span>

        </Link>

        {/* ==========================================
    CADASTRAR ADMINISTRADOR
========================================== */}

<Link
  to="/painel-administrativo/cadastrar-administrador"
  className="painel-opcao"
>

  <span className="painel-icone">
    👤
  </span>

  <span className="painel-opcao-titulo">
    Cadastrar Administrador
  </span>

  <span className="painel-opcao-descricao">
    Cadastre novos administradores do sistema.
  </span>

</Link>

        


      </div>

    </main>

  );

}

export default PainelAdministrativo;