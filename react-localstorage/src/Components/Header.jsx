import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../css/estilos.css"; // Asegúrate de que la ruta sea correcta

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header d-flex justify-content-between align-items-center p-3">
      {/* Logo */}
      <div className="logo d-flex align-items-center">
        <img
          src="/img/logon1.jpg"
          alt="Logo Tienda"
          style={{ height: "40px", marginRight: "10px" }}
        />
        <h1>Insert Ram Store</h1>
      </div>

      {/* Botón menú responsive */}
      <button
        className="menu-toggle d-md-none"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          background: "none",
          border: "none",
          fontSize: "24px",
          color: "white",
          cursor: "pointer"
        }}
      >
        ☰
      </button>

      {/* Navegación */}
      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
        <ul>
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/nosotros">Nosotros</Link></li>
          <li><Link to="/productos">Productos</Link></li>
          <li><Link to="/registro">Registro</Link></li>
          <li><Link to="/inicioSesion">Inicio de Sesión</Link></li>
          <li><Link to="/blog">Blogs</Link></li>
          <li><Link to="/contacto">Contacto</Link></li>
        </ul>
      </nav>

      {/* Carrito */}
      <div className="carrito">
        <Link to="/carrito">
          <img
            src="https://cdn-icons-png.flaticon.com/512/263/263142.png"
            alt="Carrito"
            style={{ height: "32px", marginRight: "5px" }}
          />
          Carrito
        </Link>
      </div>
    </header>
  );
};

export default Header;
