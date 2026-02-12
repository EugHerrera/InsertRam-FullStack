package com.example.demo;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import com.example.demo.entity.Usuario;
import com.example.demo.repository.UsuarioRepository;

@Component
public class DataLoaderUsuarios implements CommandLineRunner {

    private final UsuarioRepository repo;

    public DataLoaderUsuarios(UsuarioRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) throws Exception {

        // Evita duplicados
        if (repo.count() > 0) return;

        // Crear ADMIN
        Usuario admin = new Usuario();
        admin.setNombre("Admin");
        admin.setApellido("Principal");
        admin.setCorreo("admin@gmail.com");
        admin.setContrasena("1234"); // puedes encriptarlo después
        admin.setDireccion("Santiago Centro");
        admin.setTelefono(999999999);
        admin.setRol("admin");
        repo.save(admin);

        // Crear CLIENTE
        Usuario cliente = new Usuario();
        cliente.setNombre("Cliente");
        cliente.setApellido("Normal");
        cliente.setCorreo("cliente@gmail.com");
        cliente.setContrasena("1234");
        cliente.setDireccion("Providencia");
        cliente.setTelefono(888888888);
        cliente.setRol("cliente");
        repo.save(cliente);

        System.out.println("Usuarios iniciales cargados correctamente");
    }
}
