package com.example.demo.service;

import com.example.demo.entity.VentaRequest;
import com.example.demo.entity.Ventas;

import java.util.List;
import java.util.Optional;

public interface VentasService {

    List<Ventas> findAll();

    Optional<Ventas> findById(Long id);

    Ventas create(Ventas ventas);

    Ventas update(Long id, Ventas ventas);

    void deleteById(Long id);

    Ventas registrarVenta(VentaRequest request);

    List<Ventas> findByUsuarioId(Long usuarioId);
}