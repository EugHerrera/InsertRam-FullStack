package com.example.demo.service;

import com.example.demo.entity.CarritoItem;
import java.util.List;

public interface CarritoService {
    List<CarritoItem> obtenerCarrito(Long usuarioId);
    CarritoItem agregarProducto(CarritoItem item);
    CarritoItem actualizarCantidad(Long itemId, Integer cantidad);
    void eliminarItem(Long itemId);
    void vaciarCarrito(Long usuarioId);
}