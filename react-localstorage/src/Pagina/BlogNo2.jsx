import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/estilos.css";

const BlogNo2 = () => {
  return (
    <>
      <main className="container my-5">
        <article className="card p-4 shadow">
          <h2 className="mb-3">Guía para armar tu propio PC gamer en 2025</h2>
          <p className="text-muted">Publicado el 10 de Septiembre, 2025</p>

          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80"
            className="card-img-top w-50 mx-auto d-block"
            alt="Componentes de PC"
            style={{ maxHeight: "320px", objectFit: "cover" }}
          />

          <p className="mt-4">
            Armar un PC gamer nunca había sido tan accesible como en 2025. Con la amplia oferta de componentes disponibles, 
            puedes construir un computador adaptado a tus necesidades y presupuesto.
          </p>

          <h4>El corazón del PC: la tarjeta gráfica</h4>
          <p>
            Si planeas jugar títulos exigentes en 4K o aprovechar los últimos avances en Ray Tracing, tu mayor inversión 
            debe ser en la GPU. Hoy en día, marcas como NVIDIA y AMD lideran el mercado con modelos cada vez más eficientes.
          </p>

          <h4>Procesador y memoria RAM</h4>
          <p>
            Un procesador multinúcleo y al menos 16 GB de RAM son la base mínima recomendada. 
            Para gaming competitivo, 32 GB garantizan fluidez y multitarea sin problemas.
          </p>

          <h4>Almacenamiento ultrarrápido</h4>
          <p>
            Los SSD NVMe de cuarta y quinta generación permiten tiempos de carga casi instantáneos. 
            Instalar tus juegos en estas unidades mejora la experiencia en todo sentido.
          </p>

          <blockquote className="blockquote my-4">
            <p>"Tu PC gamer no solo es una máquina de juegos, es una herramienta de creatividad y productividad".</p>
          </blockquote>

          <p>
            En <strong>Insert Ram Store</strong> ofrecemos kits de inicio para que armes tu primer PC gamer, 
            así como componentes avanzados para expertos. Descubre más en nuestra{" "}
            <Link to="/productos">sección de productos</Link>.
          </p>

          <div className="mt-4">
            <Link to="/blog" className="btn btn-secondary">← Volver al Blog</Link>
          </div>
        </article>
      </main>


    </>
  );
};

export default BlogNo2;
