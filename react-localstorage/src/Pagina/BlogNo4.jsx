import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/estilos.css";

const BlogNo4 = () => {
  return (
    <>
      <main className="container my-5">
        <article className="card p-4 shadow">
          <h2 className="mb-3">Realidad Virtual: el futuro de los videojuegos</h2>
          <p className="text-muted">Publicado el 1 de Septiembre, 2025</p>

          <img
            src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80"
            className="card-img-top w-75 mx-auto d-block mb-4"
            alt="Realidad Virtual"
            style={{ maxHeight: "400px", objectFit: "cover" }}
          />

          <p>
            La realidad virtual (VR) está revolucionando el mundo del entretenimiento digital. 
            Lo que hace unos años parecía ciencia ficción, hoy se convierte en una experiencia al alcance de los jugadores.
          </p>

          <h4>Experiencias inmersivas</h4>
          <p>
            Los visores VR actuales ofrecen resoluciones 8K por ojo y sistemas de seguimiento avanzados, 
            logrando una inmersión casi total en los mundos virtuales.
          </p>

          <h4>Aplicaciones más allá del gaming</h4>
          <p>
            La VR no solo se queda en los videojuegos. Hoy en día se utiliza en educación, medicina, simuladores de vuelo 
            y diseño arquitectónico.
          </p>

          <h4>Accesorios que mejoran la experiencia</h4>
          <p>
            Guantes hápticos, trajes de movimiento y plataformas de desplazamiento están expandiendo los límites 
            de la interacción digital.
          </p>

          <blockquote className="blockquote my-4">
            <p>"El futuro de los videojuegos no solo se jugará en una pantalla, se vivirá en mundos virtuales".</p>
          </blockquote>

          <p>
            En <strong>Insert Ram Store</strong> ofrecemos accesorios y equipos de VR para que des el primer paso en esta nueva era. 
            Explora nuestra <Link to="/productos">tienda de productos</Link> y descubre lo que viene.
          </p>

          <div className="mt-4">
            <Link to="/blog" className="btn btn-secondary">← Volver al Blog</Link>
          </div>
        </article>
      </main>


    </>
  );
};

export default BlogNo4;
