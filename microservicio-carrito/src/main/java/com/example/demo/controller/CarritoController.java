package com.example.demo.controller;

import com.example.demo.entity.CarritoItem;
import com.example.demo.service.CarritoService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/carrito")
@CrossOrigin(origins = "*")
public class CarritoController {

    private final CarritoService service;

    public CarritoController(CarritoService service) {
        this.service = service;
    }

    // Obtener carrito por usuario
    @GetMapping("/{usuarioId}")
    public List<CarritoItem> getCarrito(@PathVariable Long usuarioId) {
        return service.obtenerCarrito(usuarioId);
    }

    // Agregar producto (body: CarritoItem con usuarioId, productoId, nombre, precio, imagen, cantidad opcional)
    @PostMapping
    public CarritoItem agregar(@RequestBody CarritoItem item) {
        return service.agregarProducto(item);
    }

    // Actualizar cantidad
    @PutMapping("/{itemId}/{cantidad}")
    public CarritoItem actualizar(@PathVariable Long itemId, @PathVariable Integer cantidad) {
        return service.actualizarCantidad(itemId, cantidad);
    }

    // Eliminar item
    @DeleteMapping("/{itemId}")
    public void eliminar(@PathVariable Long itemId) {
        service.eliminarItem(itemId);
    }

    // Vaciar carrito de un usuario
    @DeleteMapping("/vaciar/{usuarioId}")
    public void vaciar(@PathVariable Long usuarioId) {
        service.vaciarCarrito(usuarioId);
    }
}
