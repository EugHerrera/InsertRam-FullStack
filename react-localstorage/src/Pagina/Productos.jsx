import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../css/estilos.css";
import { resolveLocalImage } from "../utils/images";

// 💥 URL base de tu backend (Puerto CORREGIDO a 8081)
const BASE_URL = "http://localhost:8081";

// 🛒 Agregar al carrito
const agregarAlCarrito = (producto) => {
    const carritoActual = JSON.parse(localStorage.getItem("carrito")) || [];
    const existe = carritoActual.find((item) => item.id === producto.id);

    if (existe) {
        existe.cantidad += 1;
        alert("🔁 Cantidad actualizada en el carrito");
    } else {
        carritoActual.push({ ...producto, cantidad: 1 });
        alert("✅ Producto agregado al carrito");
    }

    localStorage.setItem("carrito", JSON.stringify(carritoActual));
    window.dispatchEvent(new Event("carritoActualizado"));
};

const Productos = () => {
    const [productos, setProductos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${BASE_URL}/api/productos`)
            .then((res) => {
                // VERIFICACIÓN CLAVE: Si la respuesta no es 200 (como 500 Internal Server Error)
                if (!res.ok) {
                    throw new Error(`HTTP Error! Status: ${res.status}. No se pudo obtener la lista de productos.`);
                }
                return res.json();
            })
            .then((data) => {
                setProductos(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error cargando productos:", err);
                setLoading(false);
                // Si falla, aseguramos que 'productos' sea un array vacío
                setProductos([]);
            });
    }, []);

    // Función auxiliar para obtener la URL correcta (absoluta) de la imagen principal
    const getImagenUrl = (producto) => {
        // Soporta: producto.imagenes[0], producto.imagen, nombres de archivo ("tec1.jpg"),
        // rutas relativas tipo "img/tec1.jpg", rutas con barra "/img/tec1.jpg", y URLs absolutas.
        const imagenPrincipal = producto.imagenes?.[0] ?? producto.imagen;

        if (!imagenPrincipal) return "/placeholder.svg";

        if (typeof imagenPrincipal !== "string") return "/placeholder.svg";

        // 1) URL externa (http/https)
        if (imagenPrincipal.startsWith("http://") || imagenPrincipal.startsWith("https://")) {
            return imagenPrincipal;
        }

        // 2) Si el archivo existe en src/img (resuelto por Vite), devolver la URL resuelta
        const local = resolveLocalImage(imagenPrincipal);
        if (local) return local;

        // 3) Rutas que apuntan al frontend (public/img)
        if (imagenPrincipal.startsWith("/img") || imagenPrincipal.startsWith("img/")) {
            return imagenPrincipal.startsWith("/") ? imagenPrincipal : `/${imagenPrincipal}`;
        }

        // 4) Rutas empezando con '/' pero no en /img: se asume provienen del backend y se prefija BASE_URL
        if (imagenPrincipal.startsWith("/")) {
            return `${BASE_URL}${imagenPrincipal}`;
        }

        // 5) Si es sólo un nombre de archivo, buscar en /img en la carpeta public como fallback
        return `/img/${imagenPrincipal}`;
    };


    return (
        <main className="container my-5">

            <section className="intro text-center mb-5">
                <h2>Productos disponibles de Tecnología</h2>
                <p>Productos en tu tienda favorita Insert Ram </p>
            </section>

            <section className="productos mb-5">
                <h3>Listado de Productos</h3>
                <div className="row row-cols-1 row-cols-md-3 g-5 mt-3">
                    {loading ? (
                        <p className="text-center">Cargando productos...</p>
                    ) : productos.length === 0 ? (
                        <p className="text-center text-danger">No se pudieron cargar los productos o no hay productos registrados.</p>
                    ) : (
                        productos.map((prod) => {
                            const imgUrl = getImagenUrl(prod);
                            if (import.meta.env.DEV) console.log(`Productos product ${prod.id} image ->`, imgUrl);
                            return (
                                <div className="col" key={prod.id}>
                                <div className="card h-100 shadow-sm border-0 rounded-4">

                                    <Link to={`/productos/${prod.id}`}>
                                        <img
                                            // 💥 CAMBIO CLAVE: Usamos la función auxiliar para la URL
                                            src={imgUrl}
                                            onError={(e) => { e.currentTarget.src = '/placeholder.svg'; }}
                                            className="card-img-top p-3"
                                                alt={prod.nombre}
                                                style={{
                                                        height: "250px",
                                                        objectFit: "contain",
                                                        backgroundColor: "#f8f9fa",
                                                        borderRadius: "10px",
                                                }}
                                        />
                                    </Link>

                                    <div className="card-body d-flex flex-column justify-content-between">
                                        <div>
                                            <h5 className="card-title">{prod.nombre}</h5>
                                            <p className="card-text">{prod.descripcion}</p>
                                            <p className="fw-bold text-primary">${prod.precio?.toLocaleString()}</p>
                                        </div>

                                        <div className="mt-3">
                                            <button
                                                className="btn btn-primary w-100 mb-2"
                                                onClick={() => agregarAlCarrito(prod)}
                                            >
                                                Agregar al carrito
                                            </button>

                                            <Link
                                                to={`/productos/${prod.id}`}
                                                className="btn btn-outline-secondary w-100"
                                            >
                                                Ver Detalle
                                            </Link>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        );
                    })
                )}
                </div>
            </section>

        </main>
    );
};

export default Productos;