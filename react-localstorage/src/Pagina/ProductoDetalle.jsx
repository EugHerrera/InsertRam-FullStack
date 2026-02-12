import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
// import "../css/estilos.css"; 

const ProductoDetalle = () => {
    const { id } = useParams(); // Captura el ID del producto
    const navigate = useNavigate();

    const [producto, setProducto] = useState(null);
    const [cargando, setCargando] = useState(true);
    // 💥 NUEVO: Estado para controlar el índice del carrusel
    const [index, setIndex] = useState(0);

    // 💥 URL base de tu backend (CORREGIDO: Puerto 8081)
    const BASE_URL = "http://localhost:8081";

    useEffect(() => {
        // 💥 Resetear el carrusel y cargar el producto
        setIndex(0);
        fetch(`${BASE_URL}/api/productos/${id}`)
            .then(async (res) => {
                if (!res.ok) {
                    // Manejamos errores 404/500 aquí
                    throw new Error(`Producto no encontrado o error del servidor (Status: ${res.status})`);
                }
                return res.json();
            })
            .then((data) => {
                setProducto(data);
                setCargando(false);
            })
            .catch((err) => {
                console.error("Error cargando producto:", err);
                setProducto(null);
                setCargando(false);
            });
    }, [id]);


    // -------------------------------------------------------------
    // 💥 Lógica para Corregir Rutas y Controlar Carrusel
    // -------------------------------------------------------------

    // Placeholder de imagen más robusto
    const PLACEHOLDER_IMG = "https://placehold.co/400x400/CCCCCC/000000?text=Sin+Imagen";

    // Obtener la lista de imágenes (producto.imagenes) y corregir las rutas
    const imagenesDelBackend = producto?.imagenes || [];

    const imagenesAbsolutas = imagenesDelBackend.map(url => {
        // Si la URL comienza con '/' (ruta local), añade la URL base
        if (url.startsWith('/')) {
            return `${BASE_URL}${url}`;
        }
        // Si no (URL externa), úsala tal cual
        return url;
    });

    // Lógica del carrusel, ahora usa el arreglo 'imagenesAbsolutas'
    const showSlide = (i) => {
        const newIndex = (i + imagenesAbsolutas.length) % imagenesAbsolutas.length;
        setIndex(newIndex);
    };

    const hayMultiplesImagenes = imagenesAbsolutas.length > 1;
    const imagenActual = imagenesAbsolutas[index] || PLACEHOLDER_IMG;

    // -------------------------------------------------------------

    const agregarAlCarrito = () => {
        const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
        const existe = carrito.find((p) => p.id === producto.id);

        if (existe) {
            existe.cantidad += 1;
        } else {
            carrito.push({ ...producto, cantidad: 1 });
        }

        localStorage.setItem("carrito", JSON.stringify(carrito));
        alert("🛒 Producto agregado al carrito");
    };

    if (cargando) return <p className="text-center mt-5">Cargando...</p>;
    if (!producto) return <p className="text-center mt-5 text-danger">Producto no encontrado. Revisa los logs de tu backend (Error 500)</p>;


    return (
        <main className="container my-5">
            <button className="btn btn-secondary mb-4" onClick={() => navigate(-1)}>
                🔙 Volver
            </button>

            <h1 className="text-center mb-4">{producto.nombre}</h1>

            <div className="d-flex flex-wrap justify-content-center gap-5">

                {/* Información producto */}
                <div>
                    <p><strong>Descripción:</strong> {producto.descripcion}</p>
                    <p className="fs-4 fw-bold">
                        ${producto.precio?.toLocaleString()}
                    </p>

                    <button className="btn btn-primary" onClick={agregarAlCarrito}>
                        🛒 Agregar al carrito
                    </button>
                </div>

                {/* 💥 CARRUSEL DINÁMICO */}
                <div>
                    <div className="carousel position-relative">

                        {/* Botón Anterior: solo si hay más de una imagen */}
                        {hayMultiplesImagenes && (
                            <button
                                className="btn btn-light position-absolute start-0 top-50 translate-middle-y"
                                onClick={() => showSlide(index - 1)}
                            >
                                &#10094;
                            </button>
                        )}

                        <img
                            // 💥 Usa la URL corregida para la imagen actual
                            src={imagenActual}
                            alt={producto.nombre}
                            className="img-fluid rounded shadow"
                            style={{ width: "400px", height: "400px", objectFit: "contain", background: "#f8f9fa" }}
                        />

                        {/* Botón Siguiente: solo si hay más de una imagen */}
                        {hayMultiplesImagenes && (
                            <button
                                className="btn btn-light position-absolute end-0 top-50 translate-middle-y"
                                onClick={() => showSlide(index + 1)}
                            >
                                &#10095;
                            </button>
                        )}
                    </div>
                </div>

            </div>
        </main>
    );
};

export default ProductoDetalle;