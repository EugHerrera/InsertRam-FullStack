import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/estilos.css";

const ProductoDet3 = () => {
  // Imágenes del carrusel
  const imagenes = [
    "https://melollevo.cl/cdn/shop/files/5b4fbbd1-0690-46e7-9f92-aa23711ecb5b.jpg?v=1748825528&width=1517",
    "https://melollevo.cl/cdn/shop/files/57250cf7-8c30-4add-8cc7-0fee9477b41b.jpg?v=1748825528&width=1517",
    "https://melollevo.cl/cdn/shop/files/48878d49-b347-4647-9163-6861067f6a73.jpg?v=1748825528&width=1517",
    "https://melollevo.cl/cdn/shop/files/426cc8fb-eca0-4486-ab49-a7e7a90ccf54.jpg?v=1748825528&width=1517",
  ];

  const [index, setIndex] = useState(0);

  const showSlide = (i) => {
    const newIndex = (i + imagenes.length) % imagenes.length;
    setIndex(newIndex);
  };

  const producto = {
    id: 3,
    nombre: "Mouse Gamer RGB 6 botones",
    precio: 19990,
    imagen: imagenes[0],
    cantidad: 1,
  };

  // Función para agregar al carrito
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
        Mouse Gamer RGB 6 botones
      </h1>

      <div className="producto-container d-flex flex-wrap justify-content-center gap-5">
        {/* INFO DEL PRODUCTO */}
        <div className="producto-info">
          <ul>
            <li>Modelo: Genérico</li>
            <li>Botones: 6 botones, 2 laterales</li>
            <li>Retroiluminación: Sí</li>
            <li>Sensibilidad: 3 Cambios de DPI (800/1200/1600 ppp)</li>
            <li>Duración batería: 2 meses</li>
            <li>Material: ABS + Metal</li>
            <li>Cable USB: Sí</li>
          </ul>
          <div className="producto-precio fs-4 fw-bold">$19.990</div>
          <button
            type="button"
            className="btn btn-primary mt-3"
            onClick={agregarAlCarrito}
          >
            Agregar al carrito
          </button>
        </div>

        {/* CARRUSEL DE IMÁGENES */}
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

export default ProductoDet3;
