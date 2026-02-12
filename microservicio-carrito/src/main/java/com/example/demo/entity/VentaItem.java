package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnore; // 1️⃣ Importar esto

@Data
@Entity
@Table(name = "venta_items")
public class VentaItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long productoId;

    private Integer cantidad;

    private Double precio; // Precio unitario al momento de la venta

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "venta_id")
    @JsonIgnore // 2️⃣ AGREGAR ESTA LÍNEA
    // Esto le dice a Spring Boot: "Cuando conviertas esto a JSON, ignora este campo".
    // Así se rompe el ciclo infinito.
    private Ventas venta; 
}