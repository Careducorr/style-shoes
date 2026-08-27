import { useEffect, useState } from "react";
import "./ListaMarcas.css";
import BotaoVoltar from "./BotaoVoltar";

function ListaMarcas({ setOpcaoSelecionada }) {

  // ==================================================
  // ESTADOS
  // ==================================================

  const [marcas, setMarcas] = useState([]);

  const [carregando, setCarregando] = useState(true);

  const [erro, setErro] = useState(null);


  // ==================================================
  // BUSCAR MARCAS
  // ==================================================

  useEffect(() => {

    async function buscarMarcas() {

      try {

        setCarregando(true);

        setErro(null);


        const resposta = await fetch(
          "https://api-e-commerce-rjeo.onrender.com/marca/listar-marcas"
        );


        // ==============================================
        // VERIFICAR RESPOSTA
        // ==============================================

        if (!resposta.ok) {

          throw new Error(
            `Erro HTTP: ${resposta.status}`
          );

        }


        // ==============================================
        // CONVERTER RESPOSTA PARA JSON
        // ==============================================

        const dados = await resposta.json();


        // ==============================================
        // SALVAR MARCAS
        // ==============================================

        setMarcas(
          dados.marcas
        );


      } catch (erro) {

        console.error(
          "Erro ao buscar marcas:",
          erro
        );


        setErro(
          "Não foi possível carregar as marcas."
        );


      } finally {

        setCarregando(false);

      }

    }


    buscarMarcas();

  }, []);


  // ==================================================
  // CARREGANDO
  // ==================================================

  if (carregando) {

    return (

      <section className="lista-marcas">

        <h2>
          Marcas Cadastradas
        </h2>

        <p>
          Carregando marcas...
        </p>

      </section>

    );

  }


  // ==================================================
  // ERRO
  // ==================================================

  if (erro) {

    return (

      <section className="lista-marcas">

        <h2>
          Marcas Cadastradas
        </h2>

        <p className="lista-marcas-erro">
          {erro}
        </p>


        {/* ============================================
            BOTÃO VOLTAR
        ============================================ */}

        <button
          className="botao-voltar"
          onClick={() =>
            setOpcaoSelecionada(null)
          }
        >
          Voltar
        </button>

      </section>

    );

  }


  // ==================================================
  // RENDER
  // ==================================================

  return (

    <section className="lista-marcas">

      <h2>
        Marcas Cadastradas
      </h2>


      {/* ==============================================
          LISTA DE MARCAS
      ============================================== */}

      {marcas.length === 0 ? (

        <p>
          Nenhuma marca cadastrada.
        </p>

      ) : (

        <div className="tabela-marcas-container">

          <table className="tabela-marcas">

            <thead>

              <tr>

                <th>
                  Marca
                </th>

                <th>
                  Cadastrada por
                </th>

                <th>
                  ID da Marca
                </th>

              </tr>

            </thead>


            <tbody>

              {marcas.map((marca) => (

                <tr
                  key={marca.id_marca}
                >

                  <td>
                    {marca.nome}
                  </td>


                  <td>
                    {marca.nome_usuario || "Não informado"}
                  </td>


                  <td>
                    {marca.id_marca}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}


    </section>

  );

}


export default ListaMarcas;