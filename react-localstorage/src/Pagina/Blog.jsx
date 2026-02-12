import React from "react";
import { Link } from "react-router-dom";
import "../css/estilos.css";

const Blog = () => {
  const blogs = [
    {
      id: 1,
      titulo: "¿Vale la pena comprar un notebook de última generación?",
      descripcion:
        "Los nuevos notebooks ofrecen procesadores más rápidos, pantallas de alta resolución y baterías de mayor duración. Aquí te contamos qué debes considerar antes de invertir en uno.",
      fecha: "Publicado el 13 de Septiembre, 2025",
      imagen:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
      enlace: "/blog/1",
    },
    {
      id: 2,
      titulo: "Guía para armar tu propio PC gamer en 2025",
      descripcion:
        "Desde la elección de la tarjeta gráfica hasta el gabinete, repasamos los componentes más importantes para construir un PC gamer potente y económico.",
      fecha: "Publicado el 10 de Septiembre, 2025",
      imagen:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      enlace: "/blog/2",
    },
    {
      id: 3,
      titulo: "Las tarjetas gráficas más recomendadas del 2025",
      descripcion:
        "Revisamos las GPUs más destacadas del mercado y sus precios, para que elijas la que más se ajusta a tus necesidades de gaming o trabajo profesional.",
      fecha: "Publicado el 5 de Septiembre, 2025",
      imagen:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      enlace: "/blog/3",
    },
    {
      id: 4,
      titulo: "Realidad Virtual: el futuro de los videojuegos",
      descripcion:
        "La realidad virtual sigue evolucionando. Conoce los avances en visores VR y cómo están transformando la forma de jugar y trabajar en entornos digitales.",
      fecha: "Publicado el 1 de Septiembre, 2025",
      imagen:
        "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80",
      enlace: "/blog/4",
    },
  ];

  return (
    <main className="container my-5">
      <section className="text-center mb-4">
        <h2>Blog Tecnológico</h2>
        <p className="lead">
          Noticias, tendencias y consejos sobre computadores, hardware y el mundo de la tecnología.
        </p>
      </section>

      <div className="row g-4 align-items-stretch">
        {blogs.map((b) => (
          <div className="col-md-6" key={b.id}>
            <div className="card blog-card h-100">
              {/* Imagen clicable */}
              <Link to={b.enlace}>
                <img
                  src={b.imagen}
                  className="card-img-top blog-img"
                  alt={b.titulo}
                />
              </Link>

              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{b.titulo}</h5>
                <p className="card-text flex-grow-1">{b.descripcion}</p>
                <p className="text-muted small">{b.fecha}</p>
                <Link
                  to={b.enlace}
                  className="btn btn-primary mt-auto align-self-start"
                >
                  Leer más
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Blog;
