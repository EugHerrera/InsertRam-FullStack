package com.example.demo.service.impl;

import com.example.demo.entity.CarritoItem;
import com.example.demo.repository.CarritoRepository;
import com.example.demo.service.CarritoService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CarritoServiceImpl implements CarritoService {

    private final CarritoRepository repo;

    public CarritoServiceImpl(CarritoRepository repo) {
        this.repo = repo;
    }

    @Override
    public List<CarritoItem> obtenerCarrito(Long usuarioId) {
        return repo.findByUsuarioId(usuarioId);
    }

    @Override
    public CarritoItem agregarProducto(CarritoItem item) {
        // Si ya existe el mismo producto para el mismo usuario, lo actualizamos (sumamos cantidades)
        List<CarritoItem> existentes = repo.findByUsuarioId(item.getUsuarioId());
        for (CarritoItem ci : existentes) {
            if (ci.getProductoId().equals(item.getProductoId())) {
                int add = item.getCantidad() == null ? 1 : item.getCantidad();
                ci.setCantidad((ci.getCantidad() == null ? 0 : ci.getCantidad()) + add);
                return repo.save(ci);
            }
        }
        if (item.getCantidad() == null) item.setCantidad(1);
        return repo.save(item);
    }

    @Override
    public CarritoItem actualizarCantidad(Long itemId, Integer cantidad) {
        CarritoItem item = repo.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Item de carrito no encontrado"));
        if (cantidad == null || cantidad <= 0) {
            throw new IllegalArgumentException("La cantidad debe ser >= 1");
        }
        item.setCantidad(cantidad);
        return repo.save(item);
    }

    @Override
    public void eliminarItem(Long itemId) {
        repo.deleteById(itemId);
    }

    @Override
    public void vaciarCarrito(Long usuarioId) {
        repo.deleteByUsuarioId(usuarioId);
    }
}
