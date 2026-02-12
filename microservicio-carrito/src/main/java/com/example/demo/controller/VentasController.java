package com.example.demo.controller;

import com.example.demo.entity.VentaRequest;
import com.example.demo.entity.Ventas;
import com.example.demo.service.VentasService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/ventas")
// Se asume que el manejo de CORS está ahora en SecurityConfig/WebConfig, 
// por lo que eliminamos la anotación @CrossOrigin aquí.
public class VentasController {

    private final VentasService service;

    public VentasController(VentasService service) {
        this.service = service;
    }

    // =========================================
    // Registrar venta con items
    // =========================================
    @PostMapping
    public ResponseEntity<?> registrar(@RequestBody VentaRequest request) {
        try {
            Ventas venta = service.registrarVenta(request);
            // Devolver la venta creada con el estado 201 Created
            return ResponseEntity.status(HttpStatus.CREATED).body(venta);
        } catch (IllegalArgumentException ex) {
            // FIX 1: Capturamos excepciones de lógica de negocio (ej. cantidad <= 0, precio negativo)
            // Devolvemos 400 Bad Request con el mensaje de error en formato JSON
            return ResponseEntity.badRequest().body("{\"message\": \"" + ex.getMessage() + "\"}");
        } catch (Exception e) {
            // FIX 2: Si el error es desconocido (ej. fallo de base de datos)
            // Devolvemos 500 Internal Server Error con el mensaje de la excepción para el debug
            // Usamos el cuerpo JSON explícito para que React pueda leerlo.
            System.err.println("Error al registrar venta: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("{\"message\": \"Error interno del servidor al registrar la venta.\"}"); 
        }
    }

    // =========================================
    // Listar TODAS LAS VENTAS (Requiere Rol ADMIN)
    // =========================================
    @GetMapping
    public ResponseEntity<List<Ventas>> listar() {
        return ResponseEntity.ok(service.findAll());
    }

    // =========================================
    // Listar por usuario
    // =========================================
    @GetMapping("/usuario/{usuarioId}")
    public ResponseEntity<List<Ventas>> ventasPorUsuario(@PathVariable Long usuarioId) {
        return ResponseEntity.ok(service.findByUsuarioId(usuarioId));
    }

    // =========================================
    // Obtener por ID
    // =========================================
    @GetMapping("/{id}")
    public ResponseEntity<Ventas> obtenerPorId(@PathVariable Long id) {
        return ResponseEntity.of(service.findById(id));
    }

    // =========================================
    // Eliminar por ID
    // =========================================
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id) {
        
        // 1. Verificar si la venta existe
        if (service.findById(id).isEmpty()) {
            // Si no existe, devuelve 404
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Venta no encontrada con ID: " + id);
        }
        
        // 2. Si existe, intenta eliminar
        try {
            service.deleteById(id);
            // Devuelve 200 OK con mensaje de éxito
            return ResponseEntity.ok().body("Venta eliminada con ID: " + id);
        } catch (Exception e) {
            // Manejar errores de DB o internos
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error interno al eliminar la venta: " + e.getMessage());
        }
    }
}