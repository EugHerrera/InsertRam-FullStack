package com.example.demo.controller;

import com.example.demo.entity.Usuario;
import com.example.demo.repository.UsuarioRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class LoginController {

    private final UsuarioRepository usuarioRepository;

    public LoginController(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Usuario loginData) {

        return usuarioRepository.findByCorreo(loginData.getCorreo())
                .map(usuario -> {
                    if (!usuario.getContrasena().equals(loginData.getContrasena())) {
                        return ResponseEntity.status(401).body("Contraseña incorrecta");
                    }
                    return ResponseEntity.ok(usuario);
                })
                .orElseGet(() -> ResponseEntity.status(401).body("Correo no encontrado"));
    }
}
