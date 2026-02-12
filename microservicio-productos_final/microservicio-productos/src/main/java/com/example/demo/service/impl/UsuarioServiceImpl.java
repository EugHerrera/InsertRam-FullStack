package com.example.demo.service.impl;

import com.example.demo.entity.Usuario;
import com.example.demo.repository.UsuarioRepository;
import com.example.demo.service.UsuarioService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UsuarioServiceImpl implements UsuarioService {

    private final UsuarioRepository usuarioRepository;

    public UsuarioServiceImpl(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @Override
    public List<Usuario> findAll() {
        return usuarioRepository.findAll();
    }

    @Override
    public Optional<Usuario> findById(Long id) {
        return usuarioRepository.findById(id);
    }

    // ✅ MÉTODO CREATE CORREGIDO PARA EL REGISTRO
    @Override
    public Usuario create(Usuario u) {
        // 1. Verificar si el correo ya existe
        if (usuarioRepository.findByCorreo(u.getCorreo()).isPresent()) {
            throw new IllegalArgumentException("El correo " + u.getCorreo() + " ya está registrado.");
        }

        // 2. Asignar un rol por defecto (CRUCIAL para evitar DataIntegrityViolation por campo 'rol' nulo)
        if (u.getRol() == null || u.getRol().isEmpty()) {
            u.setRol("CLIENTE"); 
        }

        // 3. Guardar el nuevo usuario
        // NOTA: En un entorno real, aquí se debería hashear la contraseña
        return usuarioRepository.save(u);
    }

    // Nota: Es recomendable que refactorices el método update para que no sea tan amplio.
    @Override
    public Usuario update(Long id, Usuario u) {
         Usuario usuario = usuarioRepository.findById(id)
                 .orElseThrow(() -> new RuntimeException("Usuario no encontrado con id " + id));

         usuario.setNombre(u.getNombre());
         usuario.setApellido(u.getApellido());
         usuario.setCorreo(u.getCorreo());
         usuario.setContrasena(u.getContrasena());
         usuario.setTelefono(u.getTelefono());
         usuario.setDireccion(u.getDireccion());
         usuario.setGenero(u.getGenero()); // <--- Actualización de género
         usuario.setRol(u.getRol());

         return usuarioRepository.save(usuario);
    }

    @Override
    public void deleteById(Long id) {
        usuarioRepository.deleteById(id);
    }

    @Override
    public Optional<Usuario> login(String correo, String contrasena) {
        Optional<Usuario> usuario = usuarioRepository.findByCorreo(correo);

        if (usuario.isPresent() &&
             usuario.get().getContrasena().equals(contrasena)) {
            return usuario;
        }

        return Optional.empty();
    }
}