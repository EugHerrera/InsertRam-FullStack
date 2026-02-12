import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/estilos.css";
import  mont1_1 from "../img/mon1_1.jpg";
import mont1_2 from "../img/mon1_2.jpg";
import mon1 from "../img/mon1.jpg";

const ProductoDet5 = () => {
  const imagenes = [
    mont1_1,
    mont1_2,
    mon1

  ];

  const [index, setIndex] = useState(0);

  const showSlide = (i) => {
    const newIndex = (i + imagenes.length) % imagenes.length;
    setIndex(newIndex);
  };

  const producto = {
    id: 5,
    nombre: "Monitor 27 Full HD",
    precio: 89990,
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
      {/* Botón para volver a la lista de productos */}
      <div className="mb-4">
        <Link to="/productos" className="btn btn-secondary">
          🔙 Volver a Productos
        </Link>
      </div>

      <h1 className="producto-titulo text-center mb-4">
        Monitor 27" Full HD
      </h1>

      <div className="producto-container d-flex flex-wrap justify-content-center gap-5">
        <div className="producto-info">
          <ul>
            <li>Switches: Mecánicos Blue</li>
            <li>Retroiluminación: RGB personalizable</li>
            <li>Teclas Anti-Ghosting</li>
            <li>Conexión: USB tipo C</li>
            <li>Compatibilidad: Windows, macOS</li>
            <li>Material: Aluminio + ABS</li>
            <li>Color: Negro</li>
          </ul>
          <div className="producto-precio fs-4 fw-bold">$89.990</div>
          <button
            type="button"
            className="btn btn-primary mt-3"
            onClick={agregarAlCarrito}
          >
            Agregar al carrito
          </button>
        </div>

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

export default ProductoDet5;
