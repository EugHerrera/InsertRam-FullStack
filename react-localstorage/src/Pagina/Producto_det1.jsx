import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/estilos.css";

const Producto_det1 = () => {
  const navigate = useNavigate();

  const imagenes = [
    "https://rimage.ripley.cl/home.ripley/Attachment/MKP/8051/MPM10001964545/full_image-1.jpeg",
    "https://rimage.ripley.cl/home.ripley/Attachment/MKP/8051/MPM10001964545/imagen2-1.jpeg",
    "https://rimage.ripley.cl/home.ripley/Attachment/MKP/8051/MPM10001964545/imagen3-1.jpeg",
    "https://rimage.ripley.cl/home.ripley/Attachment/MKP/8051/MPM10001964545/imagen4-1.jpeg",
  ];

  const [index, setIndex] = useState(0);

  const showSlide = (i) => {
    const newIndex = (i + imagenes.length) % imagenes.length;
    setIndex(newIndex);
  };

  const producto = {
    id: 1,
    nombre: 'Notebook HP 15"',
    modelo: "250 G10",
    procesador: "Intel Core i5-1334U",
    ram: "16GB",
    almacenamiento: "512GB SSD",
    pantalla: '15.6" Full HD',
    sistema: "Windows 11 Pro",
    color: "Gris pardo",
    precio: 599990,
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
    alert("✅ Producto agregado al carrito");
  };

  return (
    <main className="container my-5">
      {/* Botón volver */}
      <button
        className="btn btn-secondary mb-4"
        onClick={() => navigate(-1)}
      >
        🔙 Volver
      </button>

      <h1 className="producto-titulo text-center mb-4">{producto.nombre}</h1>

      <div className="producto-container d-flex flex-wrap justify-content-center gap-5">
        {/* Información del producto */}
        <div className="producto-info">
          <ul>
            <li><strong>Modelo:</strong> {producto.modelo}</li>
            <li><strong>Procesador:</strong> {producto.procesador}</li>
            <li><strong>Memoria RAM:</strong> {producto.ram}</li>
            <li><strong>Almacenamiento:</strong> {producto.almacenamiento}</li>
            <li><strong>Pantalla:</strong> {producto.pantalla}</li>
            <li><strong>Sistema Operativo:</strong> {producto.sistema}</li>
            <li><strong>Color:</strong> {producto.color}</li>
          </ul>
          <div className="producto-precio fs-4 fw-bold">
            ${producto.precio.toLocaleString()}
          </div>
          <button
            type="button"
            className="btn btn-primary mt-3"
            onClick={agregarAlCarrito}
          >
            🛒 Agregar al carrito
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

export default Producto_det1;
