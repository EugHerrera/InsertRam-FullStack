package com.example.demo.repository;

import com.example.demo.entity.Ventas;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VentasRepository extends JpaRepository<Ventas, Long> {

    // Método custom que Spring Data JPA infiere automáticamente
    List<Ventas> findByUsuarioId(Long usuarioId);
}