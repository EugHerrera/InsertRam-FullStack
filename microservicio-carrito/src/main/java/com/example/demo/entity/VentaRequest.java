package com.example.demo.entity;

import lombok.Data;
import java.util.List;

@Data
public class VentaRequest {

    private Long usuarioId;
    private List<Item> items;

    // Clase estática interna para el detalle del item de la petición
    @Data
    public static class Item {
        private Long productoId;
        private Integer cantidad;
        private Double precio;
    }
}