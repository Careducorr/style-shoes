import { useEffect, useState } from "react";
import "./ProductList.css";
import { Link } from "react-router-dom";

function ProductList({ pesquisa = "" }) {

  // ==================================================
  // PRODUTOS DA API
  // ==================================================

  const [products, setProducts] = useState([]);


  // ==================================================
  // CARREGAMENTO
  // ==================================================

  const [loading, setLoading] = useState(true);


  // ==================================================
  // BUSCAR PRODUTOS
  // ==================================================

  useEffect(() => {

    async function loadProducts() {

      try {

        const response = await fetch(
          "https://api-e-commerce-rjeo.onrender.com/produto/todos"
        );


        if (!response.ok) {

          throw new Error(
            "Erro ao buscar produtos"
          );

        }


        const data = await response.json();


        setProducts(
          Array.isArray(data.produtos)
            ? data.produtos
            : []
        );


      } catch (error) {

        console.log(
          "Erro ao buscar produtos:",
          error
        );


      } finally {

        setLoading(false);

      }

    }


    loadProducts();

  }, []);


  // ==================================================
  // TEXTO DA PESQUISA
  // ==================================================

  const textoPesquisa =
    pesquisa.trim().toLowerCase();


  // ==================================================
  // FILTRAR PRODUTOS
  // ==================================================

  const produtosFiltrados = textoPesquisa

    ? products.filter((product) => {

        const nomeProduto =
          product.nome_produto
            ?.toLowerCase() || "";

        return nomeProduto.includes(
          textoPesquisa
        );

      })

    : products;


  // ==================================================
  // CARREGANDO
  // ==================================================

  if (loading) {

    return (

      <p className="loading">
        Carregando produtos...
      </p>

    );

  }


  // ==================================================
  // NENHUM PRODUTO ENCONTRADO
  // ==================================================

  if (
    textoPesquisa &&
    produtosFiltrados.length === 0
  ) {

    return (

      <div className="nenhum-produto">

        <p>
          Nenhum produto encontrado com a palavra{" "}
          <strong>
            "{pesquisa.trim()}"
          </strong>.
        </p>

      </div>

    );

  }


  // ==================================================
  // LISTA DE PRODUTOS
  // ==================================================

  return (

    <div className="product-container">

      {produtosFiltrados.map((product) => (

        <Link
          key={`${product.id_produto}-${product.id_cor}`}
          to={`/produto/${product.id_produto}/${product.id_cor}`}
          state={{ product }}
        >

          <div className="product-card">

            {/* ==========================================
                IMAGEM PRINCIPAL
            ========================================== */}

            <img
              src={product.foto_principal}
              alt={product.nome_produto}
            />


            {/* ==========================================
                NOME
            ========================================== */}

            <h3>
              {product.nome_produto}
            </h3>


            {/* ==========================================
                PREÇO
            ========================================== */}

            <p className="price">
              R$ {product.preco}
            </p>

          </div>

        </Link>

      ))}

    </div>

  );

}


export default ProductList;