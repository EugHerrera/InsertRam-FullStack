  import React, { useState } from "react";
  import { Link } from "react-router-dom";
  import "bootstrap/dist/css/bootstrap.min.css";
  import "../css/estilos.css";
  import cam1  from "../img/cam1.jpg";
  import cam2 from "../img/cam2.jpg";
  import cam3  from "../img/cam3.jpg";

  const ProductoDet6 = () => {
    const imagenes = [

    cam1,
    cam2,
    cam3
    ];

    const [index, setIndex] = useState(0);

    const showSlide = (i) => {
      const newIndex = (i + imagenes.length) % imagenes.length;
      setIndex(newIndex);
    };

    const producto = {
      id: 6,
      nombre: "Smartwatch Deportivo",
      precio: 29990,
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
        Cámara Web 1080p
        </h1>

        <div className="producto-container d-flex flex-wrap justify-content-center gap-5">
          <div className="producto-info">
          <ul>
            <li>Resolución Full HD 1080p</li>
            <li>Micrófono incorporado con reducción de ruido</li>
            <li>Enfoque automático y corrección de luz</li>
            <li>Campo de visión amplio (hasta 90°)</li>
            <li>Compatible con Windows, macOS y Linux</li>
            <li>Conexión USB Plug & Play (sin drivers)</li>
            <li>Ideal para videollamadas, streaming y conferencias</li>
          </ul>

            <div className="producto-precio fs-4 fw-bold">$29.990</div>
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

  export default ProductoDet6;
