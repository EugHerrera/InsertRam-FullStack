package com.example.demo.service;

import com.example.demo.entity.Usuario;

import java.util.List;
import java.util.Optional;

public interface UsuarioService {

    List<Usuario> findAll();

    Optional<Usuario> findById(Long id);

    Usuario create(Usuario u);

    Usuario update(Long id, Usuario u);

    void deleteById(Long id);

    // 🚀 AGREGAR ESTE MÉTODO
    Optional<Usuario> login(String correo, String contrasena);
}
