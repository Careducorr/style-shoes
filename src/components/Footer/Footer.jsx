import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">


        <div className="footer-section brand">

          <h3>
            👟 Style Shoes
          </h3>

          <p>
            Calçados que unem estilo,<br/> conforto e qualidade <br/>
            para todos os momentos.
          </p>

        </div>


        <div className="footer-section">

          <h4>
            Atendimento
          </h4>

          <p>
            📞 (19) 98193-8854
          </p>

          <p>
            ✉ contato@styleshoes.com
          </p>

          <p>
            Seg - Sex: 08h às 18h
          </p>

        </div>


        <div className="footer-section">

          <h4>
            Institucional
          </h4>

          <a href="#">
          Sobre nós
          </a>
            
          

          <a href="#">
            Política de privacidade
          </a>

          <a href="#">
            Trocas e devoluções
          </a>

        </div>


        <div className="footer-section">

          <h4>
            Redes sociais
          </h4>

          <div className="social">

            <a href="#">
              Instagram
            </a>

            <a href="#">
              Facebook
            </a>

            <a href="#">
              TikTok
            </a>

          </div>

        </div>


      </div>


      <div className="footer-bottom">

        <p>
          © 2026 Style Shoes - Todos os direitos reservados
        </p>

      </div>


    </footer>
  );
}

export default Footer;