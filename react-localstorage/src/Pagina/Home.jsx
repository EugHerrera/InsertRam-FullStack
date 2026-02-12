import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../css/estilos.css";
import logo from "../img/logon1.jpg";
import { resolveLocalImage } from "../utils/images"; // Asegúrate de que esta utilidad exista

// =======================================================
// 🔑 DEFINICIONES REQUERIDAS
// =======================================================

// 1. URL base del Microservicio de Productos
const URL_PRODUCTOS = "http://localhost:8081/api/productos";

// 2. MOCK DATA (Datos simulados para modo offline)
const MOCK_PRODUCTOS = [
    { id: 1, nombre: "RAM DDR4 16GB", descripcion: "Memoria de alta velocidad (Mock)", precio: 89.99, imagenes: ["https://placehold.co/100x100/orange/white?text=RAM"] },
    { id: 2, nombre: "SSD NVMe 1TB", descripcion: "Almacenamiento ultrarrápido (Mock)", precio: 120.50, imagenes: ["https://placehold.co/100x100/blue/white?text=SSD"] },
    { id: 3, nombre: "Procesador i7", descripcion: "Potencia para gaming (Mock)", precio: 350.00, imagenes: ["https://placehold.co/100x100/red/white?text=CPU"] }
];

// 3. FUNCIÓN AUXILIAR DE FETCH (requestJson)
const requestJson = async (url, options = {}) => {
    try {
        const res = await fetch(url, options);
        if (!res.ok) {
            const text = await res.text();
            // Lanza un error que será capturado en el catch, activando el modo offline
            throw new Error(`HTTP Error! Status: ${res.status}. ${text || 'Fallo de servidor.'}`);
        }
        const contentType = res.headers.get("content-type") || "";
        if (contentType.includes("application/json")) return res.json();
        return null;
    } catch (err) {
        throw err;
    }
};

// =======================================================
// INICIO DEL COMPONENTE Y FUNCIONES AUXILIARES
// =======================================================

// URL base del backend (para construir URLs de imágenes)
const BASE_URL = "http://localhost:8081";

// Función auxiliar para obtener la imagen principal
const getImagenUrl = (producto) => {
    const imagenPrincipal = producto.imagenes?.[0] ?? producto.imagen;
    if (!imagenPrincipal) return "/placeholder.svg";

    if (typeof imagenPrincipal !== 'string') return "/placeholder.svg";

    // 1) URL externa
    if (imagenPrincipal.startsWith('http://') || imagenPrincipal.startsWith('https://')) {
        return imagenPrincipal;
    }

    // 2) Intentar resolver desde src/img usando el mapa generado por Vite
    const local = resolveLocalImage(imagenPrincipal);
    if (local) return local;

    // 3) Rutas que apuntan al frontend (public/img)
    if (imagenPrincipal.startsWith('/img') || imagenPrincipal.startsWith('img/')) {
        return imagenPrincipal.startsWith('/') ? imagenPrincipal : `/${imagenPrincipal}`;
    }

    // 4) Rutas empezando con '/' pero no en /img => asumimos provienen del backend
    if (imagenPrincipal.startsWith('/')) {
        return `${BASE_URL}${imagenPrincipal}`;
    }

    // 5) Nombre de archivo simple => buscar en /img en public como fallback
    return `/img/${imagenPrincipal}`;
};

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
};

// Blog estático
const blogs = [
    {
        id: 1,
        titulo: "¿Vale la pena comprar un notebook de última generación?",
        descripcion:
            "Los nuevos notebooks ofrecen procesadores más rápidos, mejor eficiencia y pantallas de mayor calidad...",
        imagen:
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
        fecha: "Publicado el 13 de Septiembre, 2025",
        enlace: "/blog/1",
    },
    {
        id: 2,
        titulo: "Guía para armar tu propio PC gamer en 2025",
        descripcion: "Desde la elección de la tarjeta gráfica hasta el gabinete ideal...",
        imagen:
            "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
        fecha: "Publicado el 10 de Septiembre, 2025",
        enlace: "/blog/2",
    },
];

const Home = () => {
    const [productos, setProductos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isOffline, setIsOffline] = useState(false);
    const [error, setError] = useState(null);

    // FUNCIÓN UNIFICADA PARA CARGAR PRODUCTOS (USA LOGICA DE OFFLINE/MOCKS)
    const cargarProductosDesdeAPI = async () => {
        setLoading(true);
        setError(null);
        setIsOffline(false);

        try {
            const data = await requestJson(URL_PRODUCTOS);
            setProductos(data || []);

        } catch (err) {
            console.error("Error al cargar productos (Server):", err.message);

            // Lógica de Mocks/Fallback si falla la API
            if (MOCK_PRODUCTOS && productos.length === 0) {
                console.warn("Activando Modo Offline. Usando Mocks.");
                setProductos(MOCK_PRODUCTOS);
                setIsOffline(true);
                setError("Error: Backend no accesible. Usando datos simulados.");
            } else {
                setError("Error: No se pudieron cargar los productos del backend.");
                setProductos([]);
            }

        } finally {
            setLoading(false);
        }
    };


    // 🔥 Cargar productos al montar el componente
    useEffect(() => {
        cargarProductosDesdeAPI();
    }, []); 

    // Tomar los últimos 3 productos
    const ultimos = productos?.slice(-3).reverse() ?? [];

    return (
        <main className="container my-5">

            {/* Mostrar el mensaje de error/offline */}
            {error && (
                <div className={`alert ${isOffline ? 'alert-warning' : 'alert-danger'} text-center shadow-sm`}>
                    {error}
                </div>
            )}

            {/* 🏠 Intro */}
            <section className="intro text-center mb-5">
                <img src={logo} alt="Logo de la tienda" style={{ height: "160px" }} />
                <h2 className="mt-3">Bienvenido a nuestra tienda online</h2>
                <p>Encuentra los mejores productos tecnológicos al mejor precio.</p>
            </section>

            {/* 🛍️ Productos */}
            <section className="productos mb-5">
                <h3 className="mb-4">Productos Destacados</h3>

                {loading ? (
                    <p>Cargando productos...</p>
                ) : productos.length === 0 ? (
                    <p className="text-danger">No se pudieron cargar productos destacados.</p>
                ) : (
                    <div className="row row-cols-1 row-cols-md-3 g-4">
                        {ultimos.map((prod) => {
                            const imgUrl = getImagenUrl(prod);
                            if (import.meta.env.DEV) console.log(`Home product ${prod.id} image ->`, imgUrl);
                            return (
                                <div className="col" key={prod.id}>
                                    <div className="card h-100 shadow-sm border-0 rounded-4 d-flex flex-column card-hover">

                                        <Link to={`/productos/${prod.id}`}>
                                            <img
                                                src={getImagenUrl(prod)}
                                                onError={(e) => { e.currentTarget.src = '/placeholder.svg'; }}
                                                alt={prod.nombre}
                                                className="card-img-top"
                                                style={{
                                                    height: "250px",
                                                    objectFit: "contain",
                                                    backgroundColor: "#f8f9fa",
                                                    borderRadius: "10px",
                                                    padding: "1rem",
                                                }}
                                            />
                                        </Link>

                                        <div className="card-body d-flex flex-column">
                                            <div className="flex-grow-1">
                                                <h5 className="card-title">{prod.nombre}</h5>
                                                <p className="card-text">{prod.descripcion}</p>
                                            </div>

                                            <p className="fw-bold text-primary mb-3">
                                                ${prod.precio?.toLocaleString()}
                                            </p>

                                            <div className="d-grid gap-2 mt-auto">
                                                <button
                                                    className="btn btn-primary w-100"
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
                        })}
                    </div>
                )}
            </section>

            {/* 📰 Blogs */}
            <section className="novedades mb-5">
                <h3 className="mb-4">Novedades</h3>
                <div className="row row-cols-1 row-cols-md-2 g-4">
                    {blogs.map((b) => (
                        <div className="col" key={b.id}>
                            <div className="card h-100 shadow-sm border-0 rounded-4 d-flex flex-column card-hover">
                                <Link to={b.enlace}>
                                    <img
                                        src={b.imagen}
                                        alt={b.titulo}
                                        className="card-img-top"
                                        style={{
                                            height: "250px",
                                            objectFit: "cover",
                                            borderTopLeftRadius: "10px",
                                            borderTopRightRadius: "10px",
                                        }}
                                    />
                                </Link>
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title">{b.titulo}</h5>
                                    <p className="card-text">{b.descripcion}</p>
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
            </section>

        </main>
    );
};

export default Home;