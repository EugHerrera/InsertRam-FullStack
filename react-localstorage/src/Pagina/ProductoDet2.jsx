import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/estilos.css";

const ProductoDet2 = () => {
  const imagenes = [
    "https://media.falabella.com/falabellaCL/130266098_01/w=1500,h=1500,fit=pad",
    "https://media.falabella.com/falabellaCL/130266098_02/w=1500,h=1500,fit=pad",
    "https://media.falabella.com/falabellaCL/130266098_03/w=1500,h=1500,fit=pad",
    "https://media.falabella.com/falabellaCL/130266098_04/w=1500,h=1500,fit=pad",
    "https://media.falabella.com/falabellaCL/130266098_05/w=1500,h=1500,fit=pad",
  ];

  const [index, setIndex] = useState(0);

  const showSlide = (i) => {
    const newIndex = (i + imagenes.length) % imagenes.length;
    setIndex(newIndex);
  };

  const producto = {
    id: 2,
    nombre: "Audífonos Bluetooth SONY WH-ULT900N",
    precio: 139990,
    imagen: imagenes[0],
    cantidad: 1,
  };

  const agregarAlCarrito = () => {
    const carritoGuardado = JSON.parse(localStorage.getItem("carrito")) || [];
    const existente = carritoGuardado.find((item) => item.id === producto.id);

    if (existente) {
      existente.cantidad += 1;
    } else {
      carritoGuardado.push(producto);
    }

    localStorage.setItem("carrito", JSON.stringify(carritoGuardado));
    alert("Producto agregado al carrito 🛒");
  };

  return (
    <main className="container my-5">
      {/* Botón volver */}
      <div className="mb-4">
        <Link to="/productos" className="btn btn-secondary">
          🔙 Volver a Productos
        </Link>
      </div>

      <h1 className="producto-titulo text-center mb-4">
        Audífonos Bluetooth SONY
      </h1>

      <div className="producto-container d-flex flex-wrap justify-content-center gap-5">
        {/* Información del producto */}
        <div className="producto-info">
          <ul>
            <li>Modelo: WH-ULT900N</li>
            <li>Tipo: Headset/Audífonos Over-ear</li>
            <li>Cancelación de ruido: Sí</li>
            <li>Duración batería: 30 horas</li>
            <li>Micrófono: Sí</li>
            <li>Color: Negro</li>
          </ul>
          <div className="producto-precio fs-4 fw-bold">$139.990</div>
          <button
            type="button"
            className="btn btn-primary mt-3"
            onClick={agregarAlCarrito}
          >
            Agregar al carrito
          </button>
        </div>

        {/* Carrusel de imágenes */}
        <div className="producto-imagen text-center">
          <div className="carousel position-relative">
            <button
              className="btn btn-light position-absolute start-0 top-50 translate-middle-y"
              onClick={() => showSlide(index - 1)}
            >
              &#10094;
            </button>
            <img
              src={imagenes[index]}
              alt={`Imagen ${index + 1}`}
              className="img-fluid rounded shadow"
              style={{ width: "400px", height: "400px", objectFit: "cover" }}
            />
            <button
              className="btn btn-light position-absolute end-0 top-50 translate-middle-y"
              onClick={() => showSlide(index + 1)}
            >
              &#10095;
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductoDet2;
