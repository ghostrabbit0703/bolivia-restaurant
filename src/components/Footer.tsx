import "./Footer.css";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-columns">
          <div className="footer-column">
            <h3>RECETAS</h3>
            <ul>
              <li><a href="#">Platos Principales</a></li>
              <li><a href="#">Postres Tradicionales</a></li>
              <li><a href="#">Bebidas Típicas</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>RESTAURANTES</h3>
            <ul>
              <li><a href="#">Encuentra Restaurantes</a></li>
              <li><a href="#">Reseñas</a></li>
              <li><a href="#">Eventos Culinarios</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>PRODUCTOS</h3>
            <ul>
              <li><a href="#">Ingredientes Bolivianos</a></li>
              <li><a href="#">Artesanía Culinaria</a></li>
              <li><a href="#">Libros de Cocina</a></li>
            </ul>
          </div>

          <div className="footer-column social">
            <p>Explora la rica cultura culinaria<br />de Bolivia.</p>
            <div className="footer-icons">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaTwitter /></a>
            </div>
          </div>
        </div>

        <hr />

        <div className="footer-bottom">
          <p>COPYRIGHT © 2025 COCINA BOLIVIANA. TODOS LOS DERECHOS RESERVADOS.</p>
          <div className="footer-links">
            <a href="#">TÉRMINOS DE SERVICIO</a>
            <span>|</span>
            <a href="#">POLÍTICA DE PRIVACIDAD</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
