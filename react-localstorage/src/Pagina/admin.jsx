import React, { useEffect, useState, useRef } from "react";

// URLs de tus Microservicios
const URL_PRODUCTOS = "http://localhost:8081/api/productos";
const URL_VENTAS = "http://localhost:8082/api/ventas";
const URL_UPLOAD = "http://localhost:8081/api/productos/imagenes/cargar";

// DATOS SIMULADOS (MOCKS) - Se usan si falla la conexión al backend
const MOCK_PRODUCTOS = [
    { id: 1, nombre: "RAM DDR4 16GB", descripcion: "Memoria de alta velocidad (Mock)", precio: 89.99, imagenes: ["https://placehold.co/100x100/orange/white?text=RAM"] },
    { id: 2, nombre: "SSD NVMe 1TB", descripcion: "Almacenamiento ultrarrápido (Mock)", precio: 120.50, imagenes: ["https://placehold.co/100x100/blue/white?text=SSD"] },
    { id: 3, nombre: "Procesador i7", descripcion: "Potencia para gaming (Mock)", precio: 350.00, imagenes: ["https://placehold.co/100x100/red/white?text=CPU"] }
];

const MOCK_VENTAS = [
    { id: 101, usuarioId: "user-mock-1", total: 210.49, items: [{ productoId: 1, cantidad: 1, precio: 89.99 }, { productoId: 2, cantidad: 1, precio: 120.50 }] },
    { id: 102, usuarioId: "user-mock-2", total: 350.00, items: [{ productoId: 3, cantidad: 1, precio: 350.00 }] }
];

const Admin = () => {
  const [activeTab, setActiveTab] = useState('productos'); 
  
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({ id: null, nombre: "", descripcion: "", precio: "", imagenes: [] });
  const [modoEditar, setModoEditar] = useState(false);
  const formRef = useRef(null);

  const [ventas, setVentas] = useState([]);
  const [error, setError] = useState(null);
  const [isOffline, setIsOffline] = useState(false);
  const [uploading, setUploading] = useState(false);

  // --- HELPER FETCH ---
  const requestJson = async (url, options = {}) => {
    try {
        const res = await fetch(url, options);
        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || `Error ${res.status}`);
        }
        const contentType = res.headers.get("content-type") || "";
        if (contentType.includes("application/json")) return res.json();
        return null;
    } catch (err) {
        throw err;
    }
  };

  // --- CARGA DE DATOS ---
  const cargarProductos = async () => {
    try {
      const data = await requestJson(URL_PRODUCTOS);
      setProductos(data || []);
      setIsOffline(false);
      setError(null);
    } catch (err) {
      console.warn("Modo Offline activado (Productos):", err.message);
      // Si ya tenemos productos (quizás del mock anterior), no los sobrescribimos a menos que estén vacíos
      if(productos.length === 0) {
          setProductos(MOCK_PRODUCTOS);
          setIsOffline(true);
      }
    }
  };

  const cargarVentas = async () => {
    try {
      const data = await requestJson(URL_VENTAS);
      setVentas(data || []);
    } catch (err) {
      console.warn("Modo Offline activado (Ventas):", err.message);
      setVentas(MOCK_VENTAS);
    }
  };

  useEffect(() => {
    cargarProductos();
    if (activeTab === 'ventas') {
        cargarVentas();
    }
  }, [activeTab]);

  // --- MANEJO DE IMÁGENES ---
  const handleImageUpload = async (e) => {
      const files = e.target.files; 
      if (!files || files.length === 0) return;

      setUploading(true);
      setError(null);

      const filesArray = Array.from(files);

      try {
          if (isOffline) {
              const newFakeUrls = filesArray.map(file => URL.createObjectURL(file));
              setForm(prev => ({ ...prev, imagenes: [...prev.imagenes, ...newFakeUrls] }));
          } else {
              const uploadPromises = filesArray.map(async (file) => {
                  const formData = new FormData();
                  formData.append("file", file);
                  
                  const res = await fetch(URL_UPLOAD, {
                      method: "POST",
                      body: formData 
                  });
                  
                  if (!res.ok) {
                      const errText = await res.text();
                      throw new Error(`Fallo al subir ${file.name}: ${errText}`);
                  }
                  return await res.text();
              });

              const uploadedUrls = await Promise.all(uploadPromises);
              setForm(prev => ({ ...prev, imagenes: [...prev.imagenes, ...uploadedUrls] }));
          }
      } catch (err) {
          setError("Error subiendo imágenes: " + err.message);
      } finally {
          setUploading(false);
          e.target.value = null; 
      }
  };

  const eliminarImagenDelForm = (indexToRemove) => {
      setForm(prev => ({
          ...prev,
          imagenes: prev.imagenes.filter((_, index) => index !== indexToRemove)
      }));
  };

  // --- ABM PRODUCTOS ---
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const guardarProducto = async (e) => {
    e.preventDefault();
    setError(null);
    
    const body = { 
        ...form, 
        precio: parseFloat(form.precio), 
        imagenes: form.imagenes 
    };
    
    try {
        if (isOffline) {
            alert("Modo Offline: Guardado simulado.");
            const nuevoProd = { ...body, id: form.id || Date.now() };
            if (modoEditar) {
                setProductos(productos.map(p => p.id === form.id ? nuevoProd : p));
            } else {
                setProductos([...productos, nuevoProd]);
            }
        } else {
            if (modoEditar) {
                await requestJson(`${URL_PRODUCTOS}/${form.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
            } else {
                await requestJson(URL_PRODUCTOS, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
            }
            cargarProductos();
        }
        setForm({ id: null, nombre: "", descripcion: "", precio: "", imagenes: [] });
        setModoEditar(false);
    } catch (err) {
        setError("Error guardando: " + err.message);
    }
  };

  const editarProducto = (p) => {
    setForm({ ...p, imagenes: p.imagenes || [] });
    setModoEditar(true);
    if(formRef.current) formRef.current.scrollIntoView({ behavior: "smooth" });
  };

  const eliminarProducto = async (id) => {
    if (!window.confirm("¿Eliminar?")) return;
    try {
        if (isOffline) {
            setProductos(productos.filter(p => p.id !== id));
        } else {
            await fetch(`${URL_PRODUCTOS}/${id}`, { method: "DELETE" });
            cargarProductos();
        }
    } catch (err) { setError(err.message); }
  };

  // --- HELPERS VISUALES MEJORADOS ---
  const getProductoImagen = (id) => {
      const p = productos.find(prod => String(prod.id) === String(id));
      // Prioridad: 1. Imagen del array, 2. Placeholder seguro
      if (p && p.imagenes && p.imagenes.length > 0) {
          return p.imagenes[0];
      }
      // Imagen por defecto si no hay foto
      return "https://placehold.co/60x60/e2e8f0/1e293b?text=No+Img";
  };
  
  const getProductoNombre = (id) => {
      const p = productos.find(prod => String(prod.id) === String(id));
      return p?.nombre || `Producto ID: ${id}`;
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Panel de Administración</h2>

      {isOffline && <div className="alert alert-warning text-center shadow-sm">⚠️ Modo Offline (Backend no conectado)</div>}

      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
            <button className={`nav-link ${activeTab==='productos'?'active':''}`} onClick={()=>setActiveTab('productos')}>Gestión de Productos</button>
        </li>
        <li className="nav-item">
            <button className={`nav-link ${activeTab==='ventas'?'active':''}`} onClick={()=>setActiveTab('ventas')}>Reporte de Ventas</button>
        </li>
      </ul>

      {error && <div className="alert alert-danger">{error}</div>}

      {/* --- PESTAÑA PRODUCTOS --- */}
      {activeTab === 'productos' && (
        <>
            <form ref={formRef} className="card p-4 mb-5 shadow" onSubmit={guardarProducto}>
                <h4>{modoEditar ? "Editar Producto" : "Nuevo Producto"}</h4>
                <div className="mb-2"><input name="nombre" className="form-control" placeholder="Nombre" value={form.nombre} onChange={handleChange} required /></div>
                <div className="mb-2"><input name="descripcion" className="form-control" placeholder="Descripción" value={form.descripcion} onChange={handleChange} required /></div>
                <div className="mb-2"><input name="precio" type="number" className="form-control" placeholder="Precio" value={form.precio} onChange={handleChange} required /></div>
                
                <div className="mb-3 border p-3 rounded bg-light">
                    <label className="form-label fw-bold">Imágenes</label>
                    <div className="input-group mb-2">
                        <input type="file" className="form-control" accept="image/*" multiple onChange={handleImageUpload} disabled={uploading} />
                        {uploading && <span className="input-group-text">Subiendo...</span>}
                    </div>
                    <div className="d-flex flex-wrap gap-2">
                        {form.imagenes.map((img, idx) => (
                            <div key={idx} className="position-relative" style={{width:'80px', height:'80px'}}>
                                <img src={img} alt="preview" className="img-thumbnail w-100 h-100 object-fit-cover" />
                                <button type="button" className="btn btn-danger btn-sm position-absolute top-0 end-0 py-0 px-1" style={{transform: 'translate(30%, -30%)'}} onClick={()=>eliminarImagenDelForm(idx)}>&times;</button>
                            </div>
                        ))}
                    </div>
                </div>

                <button className="btn btn-primary w-100">{modoEditar ? "Actualizar" : "Crear"}</button>
                {modoEditar && <button type="button" className="btn btn-secondary w-100 mt-2" onClick={()=>{setModoEditar(false); setForm({ id: null, nombre: "", descripcion: "", precio: "", imagenes: [] })}}>Cancelar</button>}
            </form>

            <div className="row g-4">
                {productos.map(p => (
                    <div className="col-md-4" key={p.id}>
                        <div className="card h-100 shadow-sm">
                            <img 
                                src={p.imagenes?.[0] || "https://placehold.co/300?text=Sin+Imagen"} 
                                className="card-img-top" 
                                style={{height:'200px', objectFit:'contain', padding:'10px'}} 
                                onError={(e) => e.target.src = "https://placehold.co/300?text=Error+Img"}
                            />
                            <div className="card-body">
                                <h5>{p.nombre}</h5>
                                <p className="text-muted small">{p.descripcion}</p>
                                <p className="fw-bold text-primary">${p.precio}</p>
                                <div className="d-flex gap-2">
                                    <button className="btn btn-warning btn-sm flex-grow-1" onClick={()=>editarProducto(p)}>Editar</button>
                                    <button className="btn btn-danger btn-sm flex-grow-1" onClick={()=>eliminarProducto(p.id)}>Eliminar</button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
      )}

      {/* --- PESTAÑA VENTAS --- */}
      {activeTab === 'ventas' && (
        <div className="card shadow">
            <div className="card-body">
                <h4>Historial de Ventas</h4>
                {ventas.length === 0 ? <p className="text-muted">No hay ventas registradas.</p> : (
                    <div className="table-responsive">
                        <table className="table table-striped align-middle">
                            <thead className="table-dark"><tr><th>ID Venta</th><th>Usuario</th><th>Total</th><th>Items</th></tr></thead>
                            <tbody>
                                {ventas.map(v => (
                                    <tr key={v.id}>
                                        <td>#{v.id}</td>
                                        <td>{v.usuarioId}</td>
                                        <td className="fw-bold text-success">${v.total}</td>
                                        <td>
                                            <ul className="list-unstyled m-0">
                                                {v.items?.map((i, idx) => (
                                                    <li key={idx} className="d-flex align-items-center mb-1 border-bottom pb-1">
                                                        {/* IMAGEN EN REPORTE DE VENTAS */}
                                                        <img 
                                                            src={getProductoImagen(i.productoId)} 
                                                            alt="prod" 
                                                            className="rounded border me-2" 
                                                            style={{width:'50px', height:'50px', objectFit:'cover'}} 
                                                            onError={(e)=>e.target.src='https://placehold.co/50?text=Err'} 
                                                        />
                                                        <div>
                                                            <div className="fw-bold small">{getProductoNombre(i.productoId)}</div>
                                                            <div className="small text-muted">x{i.cantidad} (${i.precio})</div>
                                                        </div>
                                                    </li>
                                                ))}
                                            </ul>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
      )}
    </div>
  );
};

export default Admin;