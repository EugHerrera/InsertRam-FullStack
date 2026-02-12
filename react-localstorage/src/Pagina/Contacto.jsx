import React, { useState } from "react";

const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    correoContacto: "",
    comentario: "",
  });

  const [mensaje, setMensaje] = useState("");

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.nombre || !formData.correoContacto || !formData.comentario) {
      setMensaje("Por favor completa todos los campos.");
      return;
    }

    setMensaje("✅ Tu mensaje fue enviado correctamente.");
    setFormData({ nombre: "", correoContacto: "", comentario: "" });
  };

  return (
    <main className="container my-5">
      <section className="text-center mb-4">
        <h2>Contacto</h2>
        <p className="lead">
          ¿Tienes dudas o consultas? Escríbenos y nuestro equipo te responderá lo antes posible.
        </p>
      </section>

      <div className="row">
        <div className="col-md-6">
          <form className="card p-4 shadow" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="nombre" className="form-label">Nombre completo</label>
              <input
                type="text"
                className="form-control"
                id="nombre"
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Juan Pérez"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="correoContacto" className="form-label">Correo electrónico</label>
              <input
                type="email"
                className="form-control"
                id="correoContacto"
                value={formData.correoContacto}
                onChange={handleChange}
                placeholder="ejemplo@correo.com"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="comentario" className="form-label">Comentario</label>
              <textarea
                className="form-control"
                id="comentario"
                value={formData.comentario}
                onChange={handleChange}
                rows="4"
                placeholder="Escribe tu mensaje aquí..."
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-success w-100">Enviar mensaje</button>
            {mensaje && <p className="mt-3 text-success">{mensaje}</p>}
          </form>
        </div>

        <div className="col-md-6">
          <div className="card shadow h-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.1627254688627!2d-70.64826778506141!3d-33.448889980772245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662c59e6c8d07f5%3A0x8d5c59a8f6d9e3c7!2sSantiago%20Centro!5e0!3m2!1ses!2scl!4v1694567890123"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Ubicación Tienda"
            ></iframe>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Contacto;
