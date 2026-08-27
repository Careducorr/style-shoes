import { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import "./ProductDetails.css";

function ProductDetails() {

  // ==================================================
  // DADOS DA URL
  // ==================================================

  const { id_produto, id_cor } = useParams();


  // ==================================================
  // NAVEGAÇÃO
  // ==================================================

  const navigate = useNavigate();


  // ==================================================
  // PRODUTO VINDO DO CARD
  // ==================================================

  const location = useLocation();

  const produtoDoState = location.state?.product;


  // ==================================================
  // ESTADOS
  // ==================================================

  const [product, setProduct] = useState(
    produtoDoState || null
  );

  const [variacoes, setVariacoes] = useState([]);

  const [cores, setCores] = useState([]);

  const [fotoAtual, setFotoAtual] = useState(0);

  const [tamanhoSelecionado, setTamanhoSelecionado] =
    useState(null);

  const [quantidade, setQuantidade] = useState(1);

  const [mensagemCarrinho, setMensagemCarrinho] =
    useState(null);

  const [produtoAdicionado, setProdutoAdicionado] =
    useState(false);

  const [loading, setLoading] = useState(true);


  // ==================================================
  // BUSCAR DADOS
  // ==================================================

  useEffect(() => {

    async function loadProductDetails() {

      try {

        setLoading(true);


        // ============================================
        // PRODUTO
        // ============================================

        if (!produtoDoState) {

          const responseProduto = await fetch(
            "https://api-e-commerce-rjeo.onrender.com/produto/todos"
          );


          if (!responseProduto.ok) {

            throw new Error(
              "Erro ao buscar produtos"
            );

          }


          const dataProduto =
            await responseProduto.json();


          const produtoEncontrado =
            dataProduto.produtos.find(
              (item) =>
                String(item.id_produto) ===
                String(id_produto) &&
                String(item.id_cor) ===
                String(id_cor)
            );


          if (!produtoEncontrado) {

            throw new Error(
              "Produto não encontrado"
            );

          }


          setProduct(
            produtoEncontrado
          );

        }


        // ============================================
        // CORES
        // ============================================

        const responseCores = await fetch(
          `https://api-e-commerce-rjeo.onrender.com/produto/cores-produto/${id_produto}`
        );


        if (!responseCores.ok) {

          throw new Error(
            "Erro ao buscar cores"
          );

        }


        const dataCores =
          await responseCores.json();


        setCores(
          dataCores.cores
        );


        // ============================================
        // VARIAÇÕES + FOTOS
        // ============================================

        const responseVariacoes = await fetch(
          `https://api-e-commerce-rjeo.onrender.com/produto/variacao-produto/${id_produto}/${id_cor}`
        );


        if (!responseVariacoes.ok) {

          throw new Error(
            "Erro ao buscar variações"
          );

        }


        const dataVariacoes =
          await responseVariacoes.json();


        setVariacoes(
          dataVariacoes.variacoes
        );


        // ============================================
        // RESET
        // ============================================

        setFotoAtual(0);

        setTamanhoSelecionado(null);

        setQuantidade(1);

        setMensagemCarrinho(null);

        setProdutoAdicionado(false);


      } catch (error) {

        console.log(
          "Erro:",
          error
        );

      } finally {

        setLoading(false);

      }

    }


    loadProductDetails();

  }, [
    id_produto,
    id_cor,
    produtoDoState
  ]);


  // ==================================================
  // CARREGAMENTO
  // ==================================================

  if (loading) {

    return (
      <p>
        Carregando produto...
      </p>
    );

  }


  // ==================================================
  // PRODUTO NÃO ENCONTRADO
  // ==================================================

  if (!product) {

    return (
      <p>
        Produto não encontrado.
      </p>
    );

  }


  // ==================================================
  // VARIAÇÕES NÃO ENCONTRADAS
  // ==================================================

  if (variacoes.length === 0) {

    return (
      <p>
        Nenhuma variação encontrada.
      </p>
    );

  }


  // ==================================================
  // FOTOS
  // ==================================================

  const fotos = variacoes
    .filter(
      (variacao, index, array) =>
        array.findIndex(
          (item) =>
            item.id_foto ===
            variacao.id_foto
        ) === index
    )
    .sort(
      (a, b) =>
        a.ordem - b.ordem
    );


  const fotoSelecionada =
    fotos[fotoAtual];


  // ==================================================
  // TAMANHOS
  // ==================================================

  const tamanhos =
    variacoes.filter(
      (variacao, index, array) =>
        array.findIndex(
          (item) =>
            item.id_variacao_produto ===
            variacao.id_variacao_produto
        ) === index
    );


  // ==================================================
  // ALTERAR COR
  // ==================================================

  function alterarCor(novaCor) {

    if (
      String(novaCor) ===
      String(id_cor)
    ) {

      return;

    }


    navigate(
      `/produto/${id_produto}/${novaCor}`
    );

  }


  // ==================================================
  // PRÓXIMA FOTO
  // ==================================================

  function proximaFoto() {

    if (
      fotoAtual <
      fotos.length - 1
    ) {

      setFotoAtual(
        fotoAtual + 1
      );

    }

  }


  // ==================================================
  // FOTO ANTERIOR
  // ==================================================

  function fotoAnterior() {

    if (fotoAtual > 0) {

      setFotoAtual(
        fotoAtual - 1
      );

    }

  }


  // ==================================================
  // SELECIONAR TAMANHO
  // ==================================================

  function selecionarTamanho(variacao) {

    setTamanhoSelecionado(
      variacao
    );


    setQuantidade(1);


    setMensagemCarrinho(null);

    setProdutoAdicionado(false);

  }


  // ==================================================
  // DIMINUIR QUANTIDADE
  // ==================================================

  function diminuirQuantidade() {

    if (quantidade > 1) {

      setQuantidade(
        quantidade - 1
      );

    }

  }


  // ==================================================
  // AUMENTAR QUANTIDADE
  // ==================================================

  function aumentarQuantidade() {

    if (
      tamanhoSelecionado &&
      quantidade <
      tamanhoSelecionado.quantidade
    ) {

      setQuantidade(
        quantidade + 1
      );

    }

  }


  // ==================================================
  // ADICIONAR AO CARRINHO
  // ==================================================

  function adicionarAoCarrinho() {

    // ================================================
    // VERIFICA TAMANHO
    // ================================================

    if (!tamanhoSelecionado) {

      setMensagemCarrinho({
        sucesso: false,
        texto: "Selecione um tamanho."
      });

      return;

    }


    // ================================================
    // VERIFICA ESTOQUE
    // ================================================

    if (
      quantidade >
      tamanhoSelecionado.quantidade
    ) {

      setMensagemCarrinho({
        sucesso: false,
        texto: "Quantidade indisponível em estoque."
      });

      return;

    }


    // ================================================
    // CARRINHO ATUAL
    // ================================================

    const carrinhoSalvo =
      JSON.parse(
        localStorage.getItem("carrinho")
      ) || [];

    const corSelecionada = cores.find(
      (cor) =>
        String(cor.id_cor) === String(id_cor)
    );


    // ================================================
    // ITEM DO CARRINHO
    // ================================================

    const itemCarrinho = {

      id_produto:
        tamanhoSelecionado.id_produto,

      id_cor:
        tamanhoSelecionado.id_cor,

      nome_cor:
        corSelecionada?.nome_cor,

      id_variacao_produto:
        tamanhoSelecionado.id_variacao_produto,

      nome_produto:
        product.nome_produto,

      preco:
        product.preco,

      tamanho:
        tamanhoSelecionado.tamanho,

      quantidade:
        quantidade,

      foto:
        fotoSelecionada.url

    };


    // ================================================
    // ADICIONA AO CARRINHO
    // ================================================

    carrinhoSalvo.push(
      itemCarrinho
    );


    // ================================================
    // SALVA NO LOCALSTORAGE
    // ================================================

    localStorage.setItem(
      "carrinho",
      JSON.stringify(
        carrinhoSalvo
      )
    );


    // ================================================
    // AVISA O HEADER
    // ================================================

    window.dispatchEvent(
      new Event(
        "carrinhoAtualizado"
      )
    );


    // ================================================
    // MENSAGEM DE SUCESSO
    // ================================================

    setMensagemCarrinho({
      sucesso: true,
      texto: "Produto adicionado ao carrinho."
    });


    // Desabilita o botão de adicionar
    setProdutoAdicionado(true);


    console.log(
      "Produto adicionado:",
      itemCarrinho
    );

  }


  // ==================================================
  // COMPRAR AGORA
  // ==================================================

  function comprarAgora() {

    // ================================================
    // VERIFICA TAMANHO
    // ================================================

    if (!tamanhoSelecionado) {

      setMensagemCarrinho({
        sucesso: false,
        texto: "Selecione um tamanho."
      });

      return;

    }


    // ================================================
    // VERIFICA ESTOQUE
    // ================================================

    if (
      quantidade >
      tamanhoSelecionado.quantidade
    ) {

      setMensagemCarrinho({
        sucesso: false,
        texto: "Quantidade indisponível em estoque."
      });

      return;

    }


    // ================================================
    // SE AINDA NÃO FOI ADICIONADO
    // ================================================

    if (!produtoAdicionado) {

      const carrinhoSalvo =
        JSON.parse(
          localStorage.getItem("carrinho")
        ) || [];

      const corSelecionada = cores.find(
        (cor) =>
          String(cor.id_cor) === String(id_cor)
      );


      const itemCarrinho = {

        id_produto:
          tamanhoSelecionado.id_produto,

        id_cor:
          tamanhoSelecionado.id_cor,

        nome_cor:
          corSelecionada?.nome_cor,

        id_variacao_produto:
          tamanhoSelecionado.id_variacao_produto,

        nome_produto:
          product.nome_produto,

        preco:
          product.preco,

        tamanho:
          tamanhoSelecionado.tamanho,

        quantidade:
          quantidade,

        foto:
          fotoSelecionada.url

      };


      carrinhoSalvo.push(
        itemCarrinho
      );


      localStorage.setItem(
        "carrinho",
        JSON.stringify(
          carrinhoSalvo
        )
      );


      window.dispatchEvent(
        new Event(
          "carrinhoAtualizado"
        )
      );

    }


    // ================================================
    // ABRE O CARRINHO
    // ================================================

    navigate(
      "/carrinho"
    );

  }


  // ==================================================
  // RENDER
  // ==================================================

  return (

    <div className="product-details">


      {/* ========================================== */}
      {/* GALERIA */}
      {/* ========================================== */}

      <div className="product-image-container">


        <button
          className="photo-arrow left"
          onClick={fotoAnterior}
          disabled={
            fotoAtual === 0
          }
        >
          ←
        </button>


        <img
          src={fotoSelecionada.url}
          alt={
            `${product.nome_produto} - foto ${fotoSelecionada.ordem}`
          }
        />


        <button
          className="photo-arrow right"
          onClick={proximaFoto}
          disabled={
            fotoAtual ===
            fotos.length - 1
          }
        >
          →
        </button>


      </div>


      {/* ========================================== */}
      {/* INFORMAÇÕES */}
      {/* ========================================== */}

      <div className="product-details-content">


        <h1>
          {product.nome_produto}
        </h1>


        <p>
          {product.descricao}
        </p>


        <p className="price">
          R$ {product.preco}
        </p>


        {/* ====================================== */}
        {/* CORES */}
        {/* ====================================== */}

        <div className="product-colors">

          <h3>
            Cor
          </h3>


          <div className="colors">

            {cores.map(
              (cor) => (

                <button
                  key={cor.id_cor}
                  className={
                    String(cor.id_cor) ===
                      String(id_cor)
                      ? "color-button selected"
                      : "color-button"
                  }
                  onClick={() =>
                    alterarCor(
                      cor.id_cor
                    )
                  }
                >
                  {cor.nome_cor}
                </button>

              )
            )}

          </div>

        </div>


        {/* ====================================== */}
        {/* TAMANHOS */}
        {/* ====================================== */}

        <div className="product-sizes">

          <h3>
            Tamanho
          </h3>


          <div className="sizes">

            {tamanhos.map(
              (variacao) => (

                <button
                  key={
                    variacao.id_variacao_produto
                  }
                  disabled={
                    variacao.quantidade <= 0
                  }
                  className={
                    tamanhoSelecionado?.id_variacao_produto ===
                      variacao.id_variacao_produto
                      ? "selected"
                      : ""
                  }
                  onClick={() =>
                    selecionarTamanho(
                      variacao
                    )
                  }
                >
                  {variacao.tamanho}
                </button>

              )
            )}

          </div>

        </div>


        {/* ====================================== */}
        {/* ESTOQUE */}
        {/* ====================================== */}

        {tamanhoSelecionado && (

          <p className="product-stock">

            Disponível:{" "}
            {tamanhoSelecionado.quantidade}
            {" "}unidades

          </p>

        )}


        {/* ====================================== */}
        {/* QUANTIDADE */}
        {/* ====================================== */}

        <div className="quantity-container">

          <h3>
            Quantidade
          </h3>


          <div className="quantity-control">


            <button
              onClick={
                diminuirQuantidade
              }
              disabled={
                !tamanhoSelecionado ||
                quantidade <= 1
              }
            >
              −
            </button>


            <span>
              {quantidade}
            </span>


            <button
              onClick={
                aumentarQuantidade
              }
              disabled={
                !tamanhoSelecionado ||
                quantidade >=
                tamanhoSelecionado.quantidade
              }
            >
              +
            </button>


          </div>

        </div>


        {/* ====================================== */}
        {/* MENSAGEM DO CARRINHO */}
        {/* ====================================== */}

        {mensagemCarrinho && (

          <span
            className={
              mensagemCarrinho.sucesso
                ? "cart-message success"
                : "cart-message error"
            }
          >

            <strong>
              {mensagemCarrinho.sucesso
                ? "✓"
                : "✕"
              }
            </strong>

            {mensagemCarrinho.texto}

          </span>

        )}


        {/* ====================================== */}
        {/* BOTÕES */}
        {/* ====================================== */}

        <div className="product-buttons">

          {/* Adicionar ao carrinho */}

          <button
            onClick={
              adicionarAoCarrinho
            }
            disabled={
              produtoAdicionado
            }
          >
            Adicionar ao carrinho
          </button>


          {/* Adicionar mais produtos */}

          {produtoAdicionado && (

            <button
              className="add-more-button"
              onClick={() =>
                navigate("/produtos")
              }
            >
              Adicionar mais produtos
            </button>

          )}


          {/* Comprar / Finalizar compra */}

          <button
            onClick={
              comprarAgora
            }
            disabled={
              !tamanhoSelecionado
            }
          >

            {produtoAdicionado
              ? "Finalizar a compra"
              : "Comprar"
            }

          </button>


          {/* Voltar para produtos */}

          <button
            type="button"
            className="back-products-button"
            onClick={() =>
              navigate("/produtos")
            }
          >
            ← Voltar para produtos
          </button>

        </div>


      </div>

    </div>

  );

}


export default ProductDetails;