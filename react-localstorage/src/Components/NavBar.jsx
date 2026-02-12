import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/estilos.css";
import logo from "../img/logon1.jpg";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cantidadCarrito, setCantidadCarrito] = useState(0);
  const [usuario, setUsuario] = useState(null);
  const [animarCarrito, setAnimarCarrito] = useState(false);
  const navigate = useNavigate();

  const actualizarContador = () => {
    // Mantener carrito en localStorage si el usuario lo puede cerrar y luego retomar
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const totalItems = carrito.reduce((acc, item) => acc + (item.cantidad || 0), 0);

    if (totalItems > cantidadCarrito) {
      setAnimarCarrito(true);
      setTimeout(() => setAnimarCarrito(false), 300);
    }

    setCantidadCarrito(totalItems);
  };

  const actualizarUsuario = () => {
    // *** LEYENDO DESDE sessionStorage ***
    const user = sessionStorage.getItem("usuario");
    if (user) setUsuario(JSON.parse(user));
    else setUsuario(null);
  };

  useEffect(() => {
    actualizarUsuario();
    actualizarContador();

    // Escuchar cambios de usuario (desde InicioSesion.jsx o CerrarSesion)
    window.addEventListener("usuarioActualizado", actualizarUsuario);

    // Escuchar eventos de carrito
    window.addEventListener("carritoActualizado", actualizarContador);
    window.addEventListener("storage", actualizarContador); // Solo funciona en distintos tabs

    return () => {
      window.removeEventListener("usuarioActualizado", actualizarUsuario);
      window.removeEventListener("carritoActualizado", actualizarContador);
      window.removeEventListener("storage", actualizarContador);
    };
  }, []);

  const cerrarSesion = () => {
    // *** ELIMINANDO DE sessionStorage ***
    sessionStorage.removeItem("usuario");
    setUsuario(null);
    window.dispatchEvent(new Event("usuarioActualizado"));
    // Redirigir al inicio al cerrar sesión
    navigate("/");
  };

  // Lógica para el enlace de administrador
  // Aceptar rol ADMIN o, como fallback temporal, el correo admin@gmail.com
  const esAdmin = usuario && (
    usuario.rol === 'ADMIN' ||
    usuario?.correo === 'admin@gmail.com' ||
    usuario?.email === 'admin@gmail.com'
  );

  return (
    <header className="header d-flex justify-content-between align-items-center p-3 text-white">
      <div className="logo d-flex align-items-center">
        <img src={logo} alt="Logo Tienda" style={{ height: "40px", marginRight: "10px" }} />
        <h1 className="m-0 fs-4">Insert Ram Store</h1>
      </div>

      <button
        className="menu-toggle d-md-none"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ background: "none", border: "none", fontSize: "24px", color: "white", cursor: "pointer" }}
      >
        ☰
      </button>

      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
        <ul className="d-flex list-unstyled m-0">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/nosotros">Nosotros</Link></li>
          <li><Link to="/productos">Productos</Link></li>

          {/* ENLACE ADMINISTRADOR */}
          {esAdmin && <li><Link to="/admin">Admin Panel</Link></li>}

          {!usuario && <li><Link to="/registro">Registro</Link></li>}
          {!usuario && <li><Link to="/InicioSesion">Inicio de Sesión</Link></li>}

          <li><Link to="/blog">Blogs</Link></li>
          <li><Link to="/contacto">Contacto</Link></li>
        </ul>
      </nav>

      <div className="d-flex align-items-center gap-3">
        {usuario && (
          <>
            {/* VISIBILIDAD DEL USUARIO */}
            <span>Hola, {usuario.nombre || usuario.correo}</span>
            <button className="btn btn-outline-light btn-sm" onClick={cerrarSesion}>
              Cerrar sesión
            </button>
          </>
        )}

        <div className={`carrito position-relative ${animarCarrito ? "animar-carrito" : ""}`}>
          <Link
            to="/carrito"
            className="text-white text-decoration-none position-relative d-flex align-items-center"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              fill="white"
              className="bi bi-cart"
              viewBox="0 0 16 16"
            >
              <path d="M0 1.5A.5.5 0 0 1 .5 1h1a.5.5 0 0 1 .485.379L2.89 5H14.5a.5.5 0 0 1 .49.598l-1.5 7A.5.5 0 0 1 13 13H4a.5.5 0 0 1-.491-.408L1.01 1.607 0 1.5zM5 12a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm7 1a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" />
            </svg>

            <span className="fw-bold ms-1">Carrito</span>

            {cantidadCarrito > 0 && (
              <span
                className="badge rounded-circle bg-danger position-absolute top-0 start-100 translate-middle"
                style={{ fontSize: "0.7rem" }}
              >
                {cantidadCarrito}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default NavBar;