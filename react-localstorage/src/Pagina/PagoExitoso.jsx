import React from "react";
import { Link } from "react-router-dom";

const PagoExitoso = () => {
  return (
    <div className="container text-center my-5">
      <h1 className="text-success mb-4">✅ ¡Pago Realizado con Éxito!</h1>
      <p className="lead">Gracias por tu compra. Tus productos están siendo procesados.</p>
      <Link to="/" className="btn btn-primary mt-4">
        🏠 Volver al inicio
      </Link>
    </div>
  );
};

export default PagoExitoso;