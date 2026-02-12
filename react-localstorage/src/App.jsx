import React, { useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";

import Header from "./Components/NavBar";
import Footer from "./Components/footer";

import Home from "./Pagina/Home";
import Productos from "./Pagina/Productos";
import ProductoDetalle from "./Pagina/ProductoDetalle";

import Blog from "./Pagina/Blog";
import BlogNo1 from "./Pagina/BlogNo1";
import BlogNo2 from "./Pagina/BlogNo2";
import BlogNo3 from "./Pagina/BlogNo3";
import BlogNo4 from "./Pagina/BlogNo4";

import Carrito from "./Pagina/Carrito";
import Nosotros from "./Pagina/Nosotros";
import RegistroUsuario from "./Pagina/RegistroUsuario";
import InicioSesion from "./Pagina/InicioSesion";
import Contacto from "./Pagina/Contacto";
import PagoExitoso from "./Pagina/PagoExitoso";

// IMPORTACIÓN NECESARIA para la página de administración
import Admin from "./Pagina/admin";
import RequireAdmin from "./Components/RequireAdmin";

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('usuario');
      if (!raw) return;
      const user = JSON.parse(raw);
      // Si el usuario es ADMIN y estamos en la raíz, redirigir al dashboard admin
      if (user?.rol === 'ADMIN' && (location.pathname === '/' || location.pathname === '')) {
        navigate('/admin', { replace: true });
      }
    } catch (e) {
      // no hacer nada si parse falla
    }
  }, [navigate, location]);
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/productos/:id" element={<ProductoDetalle />} />

          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/registro" element={<RegistroUsuario />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/carrito" element={<Carrito />} />

          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/1" element={<BlogNo1 />} />
          <Route path="/blog/2" element={<BlogNo2 />} />
          <Route path="/blog/3" element={<BlogNo3 />} />
          <Route path="/blog/4" element={<BlogNo4 />} />

          <Route path="/InicioSesion" element={<InicioSesion />} />

          <Route path="/pago-exitoso" element={<PagoExitoso />} />

          {/* RUTA ADMINISTRADOR PROTEGIDA */}
          <Route path="/admin" element={<RequireAdmin><Admin /></RequireAdmin>} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;