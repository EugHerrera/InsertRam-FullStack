import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
// Se recomienda usar axios si ya lo usas en Admin.jsx para consistencia, 
// pero mantengo fetch para no introducir una nueva dependencia si no es necesaria en este archivo.

const InicioSesion = () => {
  const [formData, setFormData] = useState({ correo: "", contrasena: "" });
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { correo, contrasena } = formData;

    try {
      const res = await fetch("http://localhost:8080/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo, contrasena }),
      });

      if (!res.ok) {
        // Manejo de errores simplificado. Si no es JSON, se lee como texto.
        const txt = await res.text();
        throw new Error(txt || `Error del servidor: ${res.status}`);
      }

      const usuario = await res.json();

      if (import.meta.env.DEV) console.log('InicioSesion - usuario recibido:', usuario);

      // Guardar usuario en sessionStorage
      sessionStorage.setItem("usuario", JSON.stringify(usuario));

      // *** NOTIFICAR AL NAVBAR DEL CAMBIO ***
      // Esto dispara el evento que el NavBar está escuchando.
      window.dispatchEvent(new Event("usuarioActualizado"));

      // Redirigir según rol. Si el backend no devuelve 'rol', aceptamos también por correo.
      const isAdmin = (usuario && (usuario.rol === "ADMIN" || usuario?.correo === "admin@gmail.com" || usuario?.email === "admin@gmail.com"));
      if (isAdmin) {
        navigate("/admin"); // Redirige al dashboard admin
      } else {
        navigate("/");
      }

    } catch (err) {
      // Si falla la conexión al backend o el login, intentamos autenticación local (localStorage)
      console.warn('InicioSesion - fallo backend, intentando login local:', err.message);

      try {
        const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        const found = usuarios.find(u => u.correo === correo && u.password === contrasena);
        if (found) {
          // Construir objeto usuario para sessionStorage (añadir rol si es admin@gmail.com)
          const usuarioLocal = {
            nombre: found.nombre || found.nombre || 'Usuario',
            correo: found.correo,
          };
          if (found.correo === 'admin@gmail.com') usuarioLocal.rol = 'ADMIN';

          sessionStorage.setItem('usuario', JSON.stringify(usuarioLocal));
          window.dispatchEvent(new Event('usuarioActualizado'));
          const isAdminLocal = usuarioLocal.rol === 'ADMIN' || usuarioLocal.correo === 'admin@gmail.com';
          if (isAdminLocal) navigate('/admin'); else navigate('/');
          return;
        }
        setMensaje('❌ Usuario/contraseña inválidos o sin conexión al servidor.');
      } catch (localErr) {
        console.error('InicioSesion - error al autenticar localmente:', localErr);
        setMensaje('❌ Error de inicio de sesión o conexión.');
      }
    }
  };

  return (
    <main className="container my-5">
      <section className="intro text-center mb-4">
        <h2>Inicio de Sesión</h2>
        <p>Ingresa tu usuario y contraseña para acceder a la tienda.</p>
      </section>

      <div className="row justify-content-center">
        <div className="col-md-6">
          <form className="card p-4 shadow" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="correo" className="form-label">Correo</label>
              <input
                type="email"
                id="correo"
                className="form-control"
                value={formData.correo}
                onChange={handleChange}
                placeholder="ejemplo@correo.com"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="contrasena" className="form-label">Contraseña</label>
              <input
                type="password"
                id="contrasena"
                className="form-control"
                value={formData.contrasena}
                onChange={handleChange}
                placeholder="Ingrese su contraseña"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">Acceder</button>

            {mensaje && <p className="mt-3 text-center text-danger">{mensaje}</p>}
          </form>
        </div>
      </div>
    </main>
  );
};

export default InicioSesion;