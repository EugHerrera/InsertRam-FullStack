package com.example.demo.service.impl;

import com.example.demo.entity.VentaItem;
import com.example.demo.entity.VentaRequest;
import com.example.demo.entity.Ventas;
import com.example.demo.repository.VentasRepository;
import com.example.demo.service.VentasService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@Transactional // Aplicar transaccionalidad a toda la clase para seguridad
public class VentasServiceImpl implements VentasService {

    private final VentasRepository repo;

    public VentasServiceImpl(VentasRepository repo) {
        this.repo = repo;
    }

    // ==========================
    // MÉTODOS CRUD BÁSICOS
    // ==========================

    @Override
    @Transactional(readOnly = true)
    public List<Ventas> findAll() {
        return repo.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Ventas> findById(Long id) {
        return repo.findById(id);
    }

    @Override
    @Transactional
    public Ventas create(Ventas ventas) {
        ventas.setId(null); 
        return repo.save(ventas);
    }

    @Override
    @Transactional
    public Ventas update(Long id, Ventas ventas) {
        Ventas existente = repo.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Venta no encontrada con ID: " + id));

        existente.setUsuarioId(ventas.getUsuarioId());
        existente.setTotal(ventas.getTotal());
        
        // Simplemente copiamos la referencia de los items (asumiendo que se manejan en registrarVenta)
        if (ventas.getItems() != null) {
            existente.setItems(ventas.getItems()); 
        }

        return repo.save(existente);
    }

    @Override
    @Transactional
    public void deleteById(Long id) {
        if (!repo.existsById(id)) {
            throw new IllegalArgumentException("Venta no encontrada con ID: " + id);
        }
        repo.deleteById(id);
    }
    
    @Override
    @Transactional(readOnly = true)
    // Asumiendo que el repositorio tiene un método findByUsuarioId(Long)
    public List<Ventas> findByUsuarioId(Long usuarioId) {
        return repo.findByUsuarioId(usuarioId);
    }


    // ==========================
    // REGISTRO REAL DE VENTA
    // ==========================

    @Override
    @Transactional
    public Ventas registrarVenta(VentaRequest request) {

        // 🛑 FIX 1: Usamos IllegalArgumentException para que el Controller devuelva 400 Bad Request
        if (request.getUsuarioId() == null || request.getUsuarioId() <= 0)
            throw new IllegalArgumentException("El ID de usuario es inválido o nulo.");

        if (request.getItems() == null || request.getItems().isEmpty())
            throw new IllegalArgumentException("La venta no tiene productos.");

        // 1️⃣ Crear venta base
        Ventas venta = new Ventas();
        // El usuarioId debe ser un Long si la base de datos lo espera así.
        venta.setUsuarioId(request.getUsuarioId()); 

        List<VentaItem> items = new ArrayList<>();
        double total = 0.0;

        // 2️⃣ Procesar items
        for (VentaRequest.Item itemReq : request.getItems()) {

            if (itemReq.getCantidad() == null || itemReq.getCantidad() <= 0)
                throw new IllegalArgumentException("La cantidad del producto " + itemReq.getProductoId() + " debe ser mayor a 0.");

            if (itemReq.getPrecio() == null || itemReq.getPrecio() < 0)
                throw new IllegalArgumentException("El precio del producto " + itemReq.getProductoId() + " no puede ser negativo.");
            
            VentaItem item = new VentaItem();
            item.setProductoId(itemReq.getProductoId());
            item.setCantidad(itemReq.getCantidad());
            item.setPrecio(itemReq.getPrecio()); 
            
            // 🛑 CRÍTICO: Establecer la relación bidireccional (VentaItem necesita saber a qué Venta pertenece)
            item.setVenta(venta); 

            items.add(item);

            total += itemReq.getCantidad() * itemReq.getPrecio();
        }

        // 3️⃣ Finalizar Venta y Guardar
        venta.setItems(items);
        venta.setTotal(total);

        // Esto guarda la venta y todos los items debido al CascadeType.ALL en la entidad Ventas
        return repo.save(venta);
    }
}