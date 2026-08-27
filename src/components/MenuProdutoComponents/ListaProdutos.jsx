import { useEffect, useState } from "react";

import "./ListaProdutos.css";
import BotaoVoltar from "../MenuMarcaComponents/BotaoVoltar";


function ProdutosCadastrados({setOpcaoSelecionada}) {

  // ==================================================
  // PRODUTOS
  // ==================================================

  const [produtos, setProdutos] = useState([]);


  // ==================================================
  // CARREGAMENTO
  // ==================================================

  const [loading, setLoading] = useState(true);


  // ==================================================
  // ERRO
  // ==================================================

  const [erro, setErro] = useState("");


  // ==================================================
  // BUSCAR PRODUTOS
  // ==================================================

  useEffect(() => {

    async function carregarProdutos() {

      try {

        setLoading(true);

        setErro("");


        // ==================================================
        // PEGA O TOKEN JWT
        // ==================================================

        const token = localStorage.getItem("token");


        // ==================================================
        // VERIFICA SE ESTÁ AUTENTICADO
        // ==================================================

        if (!token) {

          throw new Error(
            "Usuário não autenticado. Faça login novamente."
          );

        }


        // ==================================================
        // REQUISIÇÃO PARA A API
        // ==================================================

        const response = await fetch(
          "https://api-e-commerce-rjeo.onrender.com/relatorio/estoque",
          {

            method: "GET",

            headers: {

              "Content-Type": "application/json",

              "Authorization": `Bearer ${token}`

            }

          }
        );


        // ==================================================
        // CONVERTE A RESPOSTA
        // ==================================================

        const data = await response.json();


        // ==================================================
        // VERIFICA ERRO HTTP
        // ==================================================

        if (!response.ok) {

          throw new Error(
            data.mensagem ||
            "Erro ao buscar produtos cadastrados."
          );

        }


        // ==================================================
        // VERIFICA SUCESSO
        // ==================================================

        if (!data.sucesso) {

          throw new Error(
            data.mensagem ||
            "Não foi possível carregar os produtos."
          );

        }


        // ==================================================
        // SALVA OS PRODUTOS
        // ==================================================

        setProdutos(
          data.relatorio || []
        );

      }

      catch (error) {

        console.error(
          "Erro ao carregar produtos:",
          error
        );


        setErro(
          error.message ||
          "Erro ao carregar produtos cadastrados."
        );

      }

      finally {

        setLoading(false);

      }

    }


    carregarProdutos();

  }, []);


  // ==================================================
  // CARREGANDO
  // ==================================================

  if (loading) {

    return (

      <div className="produtos-cadastrados">

        <p className="produtos-loading">
          Carregando produtos cadastrados...
        </p>

      </div>

    );

  }


  // ==================================================
  // ERRO
  // ==================================================

  if (erro) {

    return (

      <div className="produtos-cadastrados">

        <div className="produtos-message error">

          <strong>
            ⚠️
          </strong>

          <span>
            {erro}
          </span>

        </div>

      </div>

    );

  }


  // ==================================================
  // NENHUM PRODUTO
  // ==================================================

  if (produtos.length === 0) {

    return (

      <div className="produtos-cadastrados">

        <div className="produtos-message">

          Nenhum produto cadastrado.

        </div>

      </div>

    );

  }


  // ==================================================
  // TABELA
  // ==================================================

  return (

    <div className="produtos-cadastrados">


      {/* ==================================================
          TÍTULO
      ================================================== */}

      <h2>
        Produtos Cadastrados
      </h2>


      {/* ==================================================
          DESCRIÇÃO
      ================================================== */}

      <p className="produtos-descricao">

        Consulte os produtos, suas variações e
        informações de estoque.

      </p>


      {/* ==================================================
          TABELA
      ================================================== */}

      <div className="produtos-tabela-container">

        <table className="produtos-tabela">


          {/* ==================================================
              CABEÇALHO
          ================================================== */}

          <thead>

            <tr>

              <th>
                Foto
              </th>

              <th>
                Nome Produto
              </th>

              <th>
                Marca
              </th>

              <th>
                Cor
              </th>

              <th>
                Tamanho
              </th>

              <th>
                Quantidade
              </th>

              <th>
                Valor Unitário
              </th>

              <th>
                Cadastrado por
              </th>

            </tr>

          </thead>


          {/* ==================================================
              CORPO
          ================================================== */}

          <tbody>

            {produtos.map(
              (produto, index) => (

                <tr
                  key={
                    `${produto.id_produto}-${produto.cor}-${produto.tamanho}-${index}`
                  }
                >


                  {/* ==========================================
                      FOTO
                  ========================================== */}

                  <td className="produto-foto">

                    {produto.foto_principal ? (

                      <img
                        src={produto.foto_principal}
                        alt={produto.produto}
                      />

                    ) : (

                      <div className="produto-sem-foto">
                        📷
                      </div>

                    )}

                  </td>


                  {/* ==========================================
                      NOME
                  ========================================== */}

                  <td>
                    {produto.produto}
                  </td>


                  {/* ==========================================
                      MARCA
                  ========================================== */}

                  <td>
                    {produto.marca}
                  </td>


                  {/* ==========================================
                      COR
                  ========================================== */}

                  <td>
                    {produto.cor}
                  </td>


                  {/* ==========================================
                      TAMANHO
                  ========================================== */}

                  <td>
                    {produto.tamanho}
                  </td>


                  {/* ==========================================
                      QUANTIDADE
                  ========================================== */}

                  <td>
                    {produto.quantidade}
                  </td>


                  {/* ==========================================
                      VALOR */}
                  {/* ========================================== */}

                  <td className="produto-valor">

                    R$ {Number(
                      produto.valor
                    ).toFixed(2)}

                  </td>


                  {/* ==========================================
                      CADASTRADO POR
                  ========================================== */}

                  <td>
                    {produto.cadastrado_por}
                  </td>


                </tr>

              )
            )}

          </tbody>

        </table>

        <BotaoVoltar 
            setOpcaoSelecionada={setOpcaoSelecionada}
        />

      </div>


    </div>

  );

}


export default ProdutosCadastrados;