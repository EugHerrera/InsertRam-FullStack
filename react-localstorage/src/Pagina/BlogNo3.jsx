import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/estilos.css";

const BlogNo3 = () => {
  return (
    <>
      <main className="container my-5">
        <article className="card p-4 shadow">
          <h2 className="mb-3">Las tarjetas gráficas más recomendadas del 2025</h2>
          <p className="text-muted">Publicado el 5 de Septiembre, 2025</p>

          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
            className="card-img-top w-75 mx-auto d-block mb-4"
            alt="Hardware de última generación"
            style={{ maxHeight: "400px", objectFit: "cover" }}
          />

          <p>
            El 2025 ha traído consigo una nueva generación de tarjetas gráficas que marcan un antes y un después en el rendimiento gráfico. 
            Desde jugadores casuales hasta profesionales del diseño, todos se benefician de estas mejoras.
          </p>

          <h4>La gama alta</h4>
          <p>
            Las tarjetas de gama alta ofrecen un rendimiento excepcional en resoluciones 4K y soporte para realidad virtual avanzada. 
            Aunque son costosas, garantizan potencia para los próximos años.
          </p>

          <h4>La gama media</h4>
          <p>
            Los modelos de gama media son ideales para quienes buscan jugar en 1080p o 1440p con calidad ultra. 
            Su precio es más accesible y ofrecen un equilibrio perfecto entre costo y rendimiento.
          </p>

          <h4>La gama de entrada</h4>
          <p>
            Incluso las tarjetas de entrada permiten experiencias fluidas en juegos competitivos, 
            siendo una opción económica para estudiantes y principiantes en el gaming.
          </p>

          <blockquote className="blockquote my-4">
            <p>"La tarjeta gráfica correcta puede darle vida a tu PC más allá de lo que imaginas".</p>
          </blockquote>

          <p>
            En <strong>Insert Ram Store</strong> tenemos stock de las GPUs más recomendadas. 
            Ingresa a nuestra <Link to="/productos">tienda</Link> y elige la que mejor se adapte a tu presupuesto.
          </p>

          <div className="mt-4">
            <Link to="/blog" className="btn btn-secondary">← Volver al Blog</Link>
          </div>
        </article>
      </main>


    </>
  );
};

export default BlogNo3;
