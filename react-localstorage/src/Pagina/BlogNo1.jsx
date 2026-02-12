import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/estilos.css";

const BlogNo1 = () => {
  return (
    <>
      <main className="container my-5">
        <article className="card p-4 shadow">
          <h2 className="mb-3">¿Vale la pena comprar un notebook de última generación?</h2>
          <p className="text-muted">Publicado el 13 de Septiembre, 2025</p>

          <img
            src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
            className="card-img-top w-50 mx-auto d-block"
            alt="Laptop nueva generación"
            style={{ maxHeight: "320px", objectFit: "cover" }}
          />

          <p className="mt-4">
            En el mundo de la tecnología, cada año aparecen nuevos modelos de notebooks con mejoras en velocidad, diseño y autonomía. 
            Sin embargo, surge la duda: ¿realmente vale la pena invertir en un notebook de última generación, o es suficiente con un modelo anterior?
          </p>

          <h4>Procesadores más rápidos</h4>
          <p>
            Los notebooks de 2025 integran procesadores de nueva generación con mayor cantidad de núcleos y eficiencia energética. 
            Esto significa que podrás abrir múltiples aplicaciones al mismo tiempo sin que tu equipo se ponga lento, algo muy útil 
            para estudiantes, profesionales y gamers.
          </p>

          <h4>Pantallas de alta resolución</h4>
          <p>
            La mayoría de los modelos nuevos incluyen pantallas 4K o al menos Full HD con tasas de refresco superiores a 120Hz. 
            Esto no solo mejora la experiencia visual para ver películas o jugar videojuegos, sino que también cuida más tu vista con tecnologías antirreflejo.
          </p>

          <h4>Baterías de mayor duración</h4>
          <p>
            Una de las quejas más comunes de los usuarios es la batería. Los notebooks actuales cuentan con baterías que duran entre 
            8 y 12 horas, lo que permite trabajar todo el día sin estar atado al cargador.
          </p>

          <h4>¿Entonces, vale la pena?</h4>
          <p>
            La respuesta depende de tu uso. Si solo necesitas un equipo para navegar en internet y tareas básicas, un modelo anterior 
            será suficiente. Pero si trabajas con diseño, edición de video, programación o gaming, un notebook de última generación 
            puede marcar la diferencia en rendimiento y productividad.
          </p>

          <blockquote className="blockquote my-4">
            <p>"Invertir en un buen notebook no es un gasto, es una inversión en tiempo y eficiencia".</p>
          </blockquote>

          <p>
            En <strong>Tienda Online</strong> tenemos distintas opciones de notebooks, desde modelos accesibles hasta los más potentes del mercado. 
            ¡Encuentra el tuyo en nuestra sección de{" "}
            <Link to="/productos">Productos</Link>!
          </p>

          <div className="mt-4">
            <Link to="/blog" className="btn btn-secondary">← Volver al Blog</Link>
          </div>
        </article>
      </main>

    </>
  );
};

export default BlogNo1;
