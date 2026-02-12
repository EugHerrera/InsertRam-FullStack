package com.example.demo.controller;

import com.example.demo.entity.Usuario;
import com.example.demo.service.UsuarioService;
import com.example.demo.repository.UsuarioRepository;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.Map;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "*")
public class UsuarioController {

    private final UsuarioService service;
    private final UsuarioRepository usuarioRepository;

    public UsuarioController(UsuarioService service, UsuarioRepository usuarioRepository) {
        this.service = service;
        this.usuarioRepository = usuarioRepository;
    }

    // GET: Todos los usuarios
    @GetMapping
    public List<Usuario> obtenerTodos() {
        return service.findAll();
    }

    // GET: Usuario por id
    @GetMapping("/{id}")
    public ResponseEntity<?> obtenerPorId(@PathVariable @Min(1) Long id) {
        Optional<Usuario> opt = service.findById(id);

        if (opt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Usuario no encontrado con ID: " + id);
        }

        return ResponseEntity.ok(opt.get());
    }

    // POST: Crear usuario
    @PostMapping
    public ResponseEntity<?> crear(@Valid @RequestBody Usuario usuario) {
        try {
            Usuario creado = service.create(usuario);
            return ResponseEntity.status(HttpStatus.CREATED).body(creado);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    // PUT: Actualizar usuario
    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable Long id, @Valid @RequestBody Usuario datos) {
        try {
            Usuario actualizado = service.update(id, datos);
            return ResponseEntity.ok(actualizado);
        } catch (RuntimeException ex) {
            if (ex.getMessage().toLowerCase().contains("no encontrado")) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
            }
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    // DELETE: Eliminar usuario
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id) {
        try {
            service.deleteById(id);
            return ResponseEntity.ok("Usuario eliminado correctamente");
        } catch (RuntimeException ex) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
        }
    }

@PostMapping("/login")
public ResponseEntity<?> login(@RequestBody Map<String, String> request) {

    String correo = request.get("correo");
    String contrasena = request.get("contrasena");

    // BUSCAR USUARIO
    Optional<Usuario> userOpt = usuarioRepository.findByCorreo(correo);

    if (userOpt.isEmpty()) {
        return ResponseEntity.status(401).body("Correo o contraseña incorrectos");
    }

    Usuario user = userOpt.get();

    // VALIDAR CONTRASEÑA
    if (!user.getContrasena().equals(contrasena)) {
        return ResponseEntity.status(401).body("Correo o contraseña incorrectos");
    }

    // LOGIN CORRECTO
    return ResponseEntity.ok(user);
}
}
