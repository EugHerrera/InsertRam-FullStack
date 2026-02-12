package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.util.List;

@Data
@Entity
@Table(name = "ventas")
public class Ventas {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long usuarioId;

    private Double total; // Campo calculado en el servicio

    // Mapeo OneToMany: 
    // - mappedBy="venta": indica el campo en la clase VentaItem que contiene la referencia a Ventas
    // - cascade=CascadeType.ALL: si guardas la Venta, guarda/actualiza los VentaItem asociados.
    // - orphanRemoval=true: si eliminas un VentaItem de la lista, lo borra de la DB.
    @OneToMany(mappedBy = "venta", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<VentaItem> items;
}