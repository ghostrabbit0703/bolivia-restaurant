import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span className="logo-circle">O</span>
      </div>

      <ul className="navbar-links">
        <li><a href="#inicio">Inicio</a></li>
        <li><a href="#nosotros">Sobre Nosotros</a></li>
        <li><a href="#comunidad">Comunidad</a></li>
      </ul>

      <button className="navbar-button">Contáctenos →</button>
    </nav>
  );
}
