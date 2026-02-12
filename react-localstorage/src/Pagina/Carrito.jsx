import React, { useEffect, useState } from "react";
// Importamos useInRouterContext para evitar conflictos de Router
import { useNavigate, BrowserRouter, useInRouterContext } from "react-router-dom";

// Función Helper: Obtiene el ID del usuario de sessionStorage de forma segura
const getUsuarioId = () => {
  const usuarioInfo = sessionStorage.getItem("usuario");
  if (usuarioInfo) {
    try {
      const user = JSON.parse(usuarioInfo);
      // 🔑 FIX: Asegurar que el ID retorne como NÚMERO (Long)
      return user.id ? Number(user.id) : (user.usuarioId ? Number(user.usuarioId) : null);
    } catch (e) {
      console.error("Error al leer usuario:", e);
      return null;
    }
  }
  return null;
};

// --- LÓGICA INTERNA DEL CARRITO ---
const CarritoContent = () => {
  const [carrito, setCarrito] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [mensajeError, setMensajeError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const carritoGuardado = JSON.parse(localStorage.getItem("carrito")) || [];
    const carritoValido = carritoGuardado.filter(
      (item) => item && item.nombre && item.precio
    );
    if (carritoValido.length !== carritoGuardado.length) {
      localStorage.setItem("carrito", JSON.stringify(carritoValido));
    }
    setCarrito(carritoValido);
  }, []);

  const total = carrito.reduce(
    (acum, item) => acum + item.precio * item.cantidad,
    0
  );

  const eliminarProducto = (id) => {
    const nuevoCarrito = carrito.filter((item) => item.id !== id);
    setCarrito(nuevoCarrito);
    localStorage.setItem("carrito", JSON.stringify(nuevoCarrito));
    window.dispatchEvent(new Event("carritoActualizado"));
  };

  const vaciarCarrito = () => {
    setCarrito([]);
    localStorage.removeItem("carrito");
    window.dispatchEvent(new Event("carritoActualizado"));
  };

  const incrementarCantidad = (id) => {
    const nuevoCarrito = carrito.map((item) =>
      item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
    );
    setCarrito(nuevoCarrito);
    localStorage.setItem("carrito", JSON.stringify(nuevoCarrito));
    window.dispatchEvent(new Event("carritoActualizado"));
  };

  const disminuirCantidad = (id) => {
    const nuevoCarrito = carrito.map((item) =>
      item.id === id && item.cantidad > 1
        ? { ...item, cantidad: item.cantidad - 1 }
        : item
    );
    setCarrito(nuevoCarrito);
    localStorage.setItem("carrito", JSON.stringify(nuevoCarrito));
    window.dispatchEvent(new Event("carritoActualizado"));
  };

  // --- FUNCIÓN PAGAR (CON PROTECCIÓN JSON) ---
  const pagar = async () => {
    setMensajeError(null);
    const usuarioId = getUsuarioId(); // Devuelve un Number o null

    if (carrito.length === 0) {
      setMensajeError("Tu carrito está vacío. Agrega productos antes de pagar.");
      return;
    }

    if (!usuarioId) {
      // Usamos alert o mensaje en pantalla
      alert("Debes iniciar sesión para completar la compra.");
      navigate("/InicioSesion");
      return;
    }

    setIsProcessing(true);

    const ventaRequest = {
      // 🔑 FIX: Ya es Number debido a getUsuarioId()
      usuarioId: usuarioId, 
      items: carrito.map((item) => ({
        productoId: item.id,
        cantidad: item.cantidad,
        precio: item.precio,
      })),
    };

    try {
      console.log("Enviando venta...", ventaRequest);
      const response = await fetch("http://localhost:8082/api/ventas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ventaRequest),
        // 🔑 FIX CRÍTICO: Incluir credenciales (cookies/sesión) para el 401
        credentials: 'include', 
      });

      // 1. Leemos como texto para evitar errores de sintaxis
      const textoRespuesta = await response.text();
      let data;

      try {
        data = JSON.parse(textoRespuesta);
      } catch (errorJson) {
        console.warn("El servidor devolvió texto no JSON:", textoRespuesta);
        // Si es 200 OK pero JSON inválido, asumimos éxito manual
        if (response.ok) {
            data = { id: "N/A", message: "Venta procesada correctamente." };
        } else {
            data = { message: textoRespuesta }; 
        }
      }

      if (response.ok) {
        console.log("Venta registrada:", data);
        alert(`¡Compra Exitosa!`); 
        vaciarCarrito();
        navigate("/pago-exitoso");
      } else {
        const mensaje = data.message || JSON.stringify(data) || "Error desconocido";
        throw new Error(mensaje);
      }

    } catch (error) {
      console.error("Error en pago:", error);
      setMensajeError(`Error al procesar el pago: ${error.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4">🛒 Tu Carrito de Compras</h2>

      {mensajeError && (
        <div className="alert alert-danger alert-dismissible fade show" role="alert">
          <strong>Atención:</strong> {mensajeError}
          <button type="button" className="btn-close" onClick={() => setMensajeError(null)}></button>
        </div>
      )}

      {carrito.length === 0 ? (
        <p className="text-muted">Tu carrito está vacío.</p>
      ) : (
        <>
          <table className="table table-bordered align-middle">
            <thead className="table-light">
              <tr>
                <th>Producto</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {carrito.map((item) => {
                // 👇👇 LÓGICA INTELIGENTE DE IMAGEN 👇👇
                // 1. Por defecto un placeholder
                let imgUrl = "https://placehold.co/60x60?text=No+Img";
                
                // 2. Si tiene un array de imágenes, usamos la primera
                if (item.imagenes && Array.isArray(item.imagenes) && item.imagenes.length > 0) {
                    imgUrl = item.imagenes[0];
                } 
                // 3. Si tiene una propiedad 'imagen' simple, la usamos
                else if (item.imagen) {
                    imgUrl = item.imagen;
                }
                // 👆👆 FIN LÓGICA IMAGEN 👆👆

                return (
                  <tr key={item.id}>
                    <td>
                      <img
                        src={imgUrl}
                        alt={item.nombre}
                        style={{ width: "60px", height: "60px", objectFit: "contain", marginRight: "10px", border: "1px solid #eee" }}
                        // Si la imagen falla al cargar (404), pone un placeholder
                        onError={(e) => {e.target.src='https://placehold.co/60x60?text=Err'}}
                      />
                      {item.nombre}
                    </td>
                    <td>${item.precio?.toLocaleString()}</td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <button
                          className="btn btn-sm btn-secondary"
                          onClick={() => disminuirCantidad(item.id)}
                          disabled={item.cantidad <= 1 || isProcessing}
                        >
                          -
                        </button>
                        <span>{item.cantidad}</span>
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() => incrementarCantidad(item.id)}
                          disabled={isProcessing}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td>${(item.precio * item.cantidad).toLocaleString()}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => eliminarProducto(item.id)}
                        disabled={isProcessing}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            
          </table>

          <div className="d-flex justify-content-between align-items-center mt-4">
            <h4>Total: ${total.toLocaleString()}</h4>
            <div className="d-flex gap-2">
              <button 
                className="btn btn-outline-danger" 
                onClick={vaciarCarrito}
                disabled={isProcessing}
              >
                Vaciar Carrito
              </button>
              <button
                className="btn btn-success"
                onClick={pagar}
                disabled={carrito.length === 0 || isProcessing}
              >
                {isProcessing ? "Procesando..." : "💳 Pagar"}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// --- WRAPPER INTELIGENTE ---
// Esto arregla el error "You cannot render a <Router> inside another <Router>"
const Carrito = () => {
  const inRouter = useInRouterContext();

  if (inRouter) {
    return <CarritoContent />;
  } else {
    return (
      <BrowserRouter>
        <CarritoContent />
      </BrowserRouter>
    );
  }
};

export default Carrito;