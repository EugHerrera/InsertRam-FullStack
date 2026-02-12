import React, { useState } from "react";
import "../css/estilos.css";

const RegistroUsuario = () => {
    // 1. ESTADO DEL FORMULARIO
    const [formData, setFormData] = useState({
        nombre: "",
        apellido: "",
        correo: "",
        password: "",
        confirmarPassword: "",
        fecha: "",
        direccion: "",
        comuna: "",
        telefono: "",
        genero: "",
    });

    // 2. ESTADO DE ERRORES
    const [errors, setErrors] = useState({});

    // Manejo de cambios
    const handleChange = (e) => {
        const { id, value } = e.target;

        // Limitar caracteres
        if ((id === "nombre" || id === "apellido") && value.length > 20) return;
        if (id === "password" && value.length > 20) return;

        // Limitar teléfono a 9 dígitos y solo números
        if (id === "telefono") {
            if (!/^\d*$/.test(value) || value.length > 9) return;
        }

        setFormData({ ...formData, [id]: value });
    };

    // Validaciones locales
    const validate = () => {
        const newErrors = {};

        // Nombre y Apellido: mínimo 10, máximo 20
        if (!formData.nombre || formData.nombre.length < 3 || formData.nombre.length > 20)
            newErrors.nombre = "El nombre debe tener entre 3 y 20 caracteres.";
        if (!formData.apellido || formData.apellido.length < 5|| formData.apellido.length > 20)
            newErrors.apellido = "El apellido debe tener entre 5 y 20 caracteres.";

        // Correo: debe terminar en dominios permitidos
        const correoRegex = /@(gmail\.com|duocuc\.cl|hotmail\.com)$/;
        if (!correoRegex.test(formData.correo))
            newErrors.correo = "Correo inválido. Debe terminar en gmail.com, duocuc.cl o hotmail.com.";

        // Contraseña: entre 4 y 10
        if (formData.password.length < 4 || formData.password.length > 10)
            newErrors.password = "La contraseña debe tener entre 4 y 10 caracteres.";
        if (formData.password !== formData.confirmarPassword)
            newErrors.confirmarPassword = "Las contraseñas no coinciden.";

        // Dirección
        if (!formData.direccion)
            newErrors.direccion = "La dirección es obligatoria.";

        // Teléfono: debe empezar con 9 y tener 9 dígitos
        if (!/^9\d{8}$/.test(formData.telefono))
            newErrors.telefono = "Debe comenzar con 9 y tener 9 dígitos.";

        // Selects
        if (!formData.region) newErrors.region = "Debe seleccionar una región.";
        if (!formData.genero) newErrors.genero = "Debe seleccionar un género.";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // ✅ FUNCIÓN PARA ENVIAR AL BACKEND (Spring Boot)
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return; 

        // 1. Mapeo de datos para el Backend
        const usuarioParaBackend = {
            nombre: formData.nombre,
            apellido: formData.apellido,
            correo: formData.correo,
            contrasena: formData.password, // Mapeo de 'password' a 'contrasena'
            telefono: parseInt(formData.telefono, 10), // Conversión a Integer
            direccion: formData.direccion,
            genero: formData.genero, // <-- Incluido para la entidad Java
            // Rol y Comuna/Región se omiten (Rol se asigna en Java)
        };

        try {
            // 2. Envío de solicitud POST al Backend: http://localhost:8080/api/usuarios
            const response = await fetch("http://localhost:8080/api/usuarios", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(usuarioParaBackend),
            });

            // 3. Manejo de la respuesta
            if (response.ok) {
                alert("✅ ¡Registro exitoso! Ya puedes iniciar sesión.");
                // Limpiar el formulario
                setFormData({
                    nombre: "", apellido: "", correo: "", password: "", confirmarPassword: "",
                    fecha: "", direccion: "", region: "", comuna: "", telefono: "", genero: "",
                });
            } else if (response.status === 400) {
                // Captura el error de correo duplicado
                const errorMessage = await response.text(); 
                alert(`⚠️ Error de registro: ${errorMessage}`);
            } else {
                // Posible 500: Error del servidor/DB
                alert("❌ Ocurrió un error inesperado al registrar el usuario. Revisa la consola del servidor Java.");
            }

        } catch (error) {
            // Error de red (servidor inactivo)
            console.error("Error de conexión:", error);
            alert("❌ Error de conexión. Asegúrate de que el Backend esté funcionando en el puerto 8080.");
        }
    };

    return (
        <main className="container my-5">
            <section className="intro text-center mb-4">
                <h2>Registro de Usuarios</h2>
                <p>Completa el formulario para crear tu cuenta en nuestra tienda online.</p>
            </section>

            <div className="row justify-content-center">
                <div className="col-md-8">
                    <form className="card p-4 shadow" onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label htmlFor="nombre" className="form-label fw-bold">Nombre</label>
                                <input
                                    type="text"
                                    id="nombre"
                                    className={`form-control ${errors.nombre ? "is-invalid" : ""}`}
                                    value={formData.nombre}
                                    onChange={handleChange}
                                    placeholder="Juan"
                                    required
                                />
                                {errors.nombre && <div className="invalid-feedback">{errors.nombre}</div>}
                            </div>

                            <div className="col-md-6 mb-3">
                                <label htmlFor="apellido" className="form-label fw-bold">Apellido</label>
                                <input
                                    type="text"
                                    id="apellido"
                                    className={`form-control ${errors.apellido ? "is-invalid" : ""}`}
                                    value={formData.apellido}
                                    onChange={handleChange}
                                    placeholder="Pérez"
                                    required
                                />
                                {errors.apellido && <div className="invalid-feedback">{errors.apellido}</div>}
                            </div>
                        </div>

                        <div className="mb-3">
                            <label htmlFor="correo" className="form-label fw-bold">Correo electrónico</label>
                            <input
                                type="email"
                                id="correo"
                                className={`form-control ${errors.correo ? "is-invalid" : ""}`}
                                value={formData.correo}
                                onChange={handleChange}
                                placeholder="ejemplo@gmail.com"
                                required
                            />
                            {errors.correo && <div className="invalid-feedback">{errors.correo}</div>}
                        </div>

                        <div className="mb-3">
                            <label htmlFor="password" className="form-label fw-bold">Contraseña</label>
                            <input
                                type="password"
                                id="password"
                                className={`form-control ${errors.password ? "is-invalid" : ""}`}
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Entre 4 y 10 caracteres"
                                required
                            />
                            {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                        </div>

                        <div className="mb-3">
                            <label htmlFor="confirmarPassword" className="form-label fw-bold">Confirmar Contraseña</label>
                            <input
                                type="password"
                                id="confirmarPassword"
                                className={`form-control ${errors.confirmarPassword ? "is-invalid" : ""}`}
                                value={formData.confirmarPassword}
                                onChange={handleChange}
                                placeholder="Repite tu contraseña"
                                required
                            />
                            {errors.confirmarPassword && <div className="invalid-feedback">{errors.confirmarPassword}</div>}
                        </div>

                        <div className="mb-3">
                            <label htmlFor="direccion" className="form-label fw-bold">Dirección</label>
                            <input
                                type="text"
                                id="direccion"
                                className={`form-control ${errors.direccion ? "is-invalid" : ""}`}
                                value={formData.direccion}
                                onChange={handleChange}
                                required
                            />
                            {errors.direccion && <div className="invalid-feedback">{errors.direccion}</div>}
                        </div>

                        <div className="mb-3">
                            <label htmlFor="telefono" className="form-label fw-bold">Teléfono</label>
                            <input
                                type="tel"
                                id="telefono"
                                className={`form-control ${errors.telefono ? "is-invalid" : ""}`}
                                value={formData.telefono}
                                onChange={handleChange}
                                placeholder="9XXXXXXXX"
                                required
                            />
                            {errors.telefono && <div className="invalid-feedback">{errors.telefono}</div>}
                        </div>

                        <div className="mb-3">
                            <label htmlFor="region" className="form-label fw-bold">Región</label>
                            <select
                                id="region"
                                className={`form-select ${errors.region ? "is-invalid" : ""}`}
                                value={formData.region}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Selecciona una región</option>
                                <option value="RM">Región Metropolitana</option>
                                <option value="V">Valparaíso</option>
                                <option value="VIII">Biobío</option>
                                <option value="X">Los Lagos</option>
                            </select>
                            {errors.region && <div className="invalid-feedback">{errors.region}</div>}
                        </div>

                        <div className="mb-3">
                            <label htmlFor="genero" className="form-label fw-bold">Género</label>
                            <select
                                id="genero"
                                className={`form-select ${errors.genero ? "is-invalid" : ""}`}
                                value={formData.genero}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Selecciona...</option>
                                <option value="masculino">Masculino</option>
                                <option value="femenino">Femenino</option>
                                <option value="otro">Otro</option>
                            </select>
                            {errors.genero && <div className="invalid-feedback">{errors.genero}</div>}
                        </div>

                        <div className="d-grid">
                            <button type="submit" className="btn btn-primary btn-lg">
                                Registrar
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    );
};

export default RegistroUsuario;