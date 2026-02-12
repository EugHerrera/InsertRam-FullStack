import React from "react";
import "../css/estilos.css";
import logo from "../img/logon1.jpg";

const Nosotros = () => {
  return (
    <main className="container my-5">
      {/* Introducción */}
      <section className="mb-5 text-center">
        <h2>Sobre Nosotros</h2>
        <p className="lead">
          Somos <strong>Tienda Online</strong>, una empresa dedicada a la venta de productos tecnológicos.
          Nuestro objetivo es acercar la mejor tecnología a estudiantes, profesionales y empresas
          con productos de calidad y a precios accesibles.
        </p>
      </section>

      {/* Productos centrados */}
      <section className="d-flex flex-column align-items-center mb-5 text-center">
        <div className="card p-4 shadow" style={{ maxWidth: "800px", width: "100%" }}>
          <img
            src={logo}
            className="img-fluid rounded mb-4"
            alt="Insert Ram Store - Tecnología y computadores"
            style={{ maxHeight: "300px", objectFit: "cover", margin: "0 auto" }}
          />
          <h3 className="mb-3">Nuestros productos</h3>
          <p className="mb-3">En nuestra tienda encontrarás:</p>
          <ul className="list-unstyled mb-0">
            <li>✅ Computadores de escritorio y notebooks de última generación.</li>
            <li>✅ Partes y repuestos: tarjetas gráficas, procesadores, discos duros, memorias RAM.</li>
            <li>✅ Periféricos y accesorios: teclados, mouses, audífonos y monitores.</li>
            <li>✅ Componentes para gaming y estaciones de trabajo de alto rendimiento.</li>
          </ul>
        </div>
      </section>

      {/* Desarrolladores visual */}
      <section className="text-center mb-5">
        <h3 className="mb-4">Los desarrolladores</h3>
        <p className="mb-5">
          Este sitio web fue creado como parte de un proyecto académico por un grupo de estudiantes
          apasionados por la programación y la tecnología. Nuestro objetivo es mostrar nuestras habilidades
          en diseño web, programación y desarrollo de aplicaciones.
        </p>

        <div className="row justify-content-center">
          {[
            { nombre: "Eugenio Herrera", rol: "Encargado del diseño y frontend" },
            { nombre: "ChatGPT", rol: "Encargado de la programación backend" },
            { nombre: "Misael Sanchez", rol: "Encargado de la corrección de código" },
          ].map((dev, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card p-4 shadow h-100 text-center">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/145/145867.png"
                  alt={dev.nombre}
                  className="mx-auto mb-3 rounded-circle"
                  style={{ height: "100px", width: "100px", objectFit: "cover" }}
                />
                <h5 className="mb-2">{dev.nombre}</h5>
                <p className="text-muted">{dev.rol}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Nosotros;
