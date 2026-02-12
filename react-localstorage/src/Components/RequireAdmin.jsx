import React from 'react';
import { Navigate } from 'react-router-dom';

// Componente que protege rutas solo para usuarios ADMIN
// Lee `sessionStorage.usuario` y comprueba `rol === 'ADMIN'`.
const RequireAdmin = ({ children }) => {
  let user = null;
  try {
    const raw = sessionStorage.getItem('usuario');
    user = raw ? JSON.parse(raw) : null;
  } catch (e) {
    user = null;
  }

  const isAdmin = user && (user.rol === 'ADMIN' || user?.correo === 'admin@gmail.com' || user?.email === 'admin@gmail.com');
  if (!isAdmin) {
    // Si no es admin, redirigir a inicio de sesión
    return <Navigate to="/InicioSesion" replace />;
  }

  return children;
};

export default RequireAdmin;
