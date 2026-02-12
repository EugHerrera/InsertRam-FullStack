import React from 'react';
import { Link } from 'react-router-dom';

function ProductCard({ id, img, title, description, price, link }) {
  const agregarAlCarrito = () => {
    if (window.agregarAlCarrito) window.agregarAlCarrito(id);
  };

  return (
    <div className="col">
      <div className="card h-100 shadow-sm border-0">
        <Link to={link}>
          <img
            src={img}
            className="card-img-top"
            alt={title}
            style={{ height: '300px', objectFit: 'contain' }}
          />
        </Link>

        <div className="card-body d-flex flex-column text-center">
          <h5 className="card-title fw-semibold mt-2">{title}</h5>
          <p className="card-text text-muted">{description}</p>
          <p className="fw-bold text-success mb-4">{price}</p>

          {/* Botón Agregar al carrito */}
          <button
            onClick={agregarAlCarrito}
            className="btn btn-primary w-100 mb-3 btn-carrito"
          >
            🛒 Agregar al carrito
          </button>

          {/* Botón Ver */}
          <Link to={link} className="btn btn-outline-primary w-100 btn-ver">
            🔍 Ver
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
