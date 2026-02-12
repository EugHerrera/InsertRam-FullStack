package com.example.demo.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "Usuarios")
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 20)
    private String nombre;

    @Column(nullable = false, length = 50) // Longitud añadida
    private String apellido;

    @Column(nullable = false, unique = true, length = 100)
    private String correo;

    @Column(nullable = false, length = 100) 
    private String contrasena;

    @Column(nullable = false)
    private Integer telefono;

    @Column(nullable = false, length = 100)
    private String direccion;

    // Nuevo campo Genero
    @Column(nullable = true, length = 15) // 'nullable = true' para que no sea obligatorio en la DB
    private String genero;
    
    @Column(nullable = false, length = 20)
    private String rol;

    // Constructor vacío
    public Usuario() { }

    // Constructor con todos los campos (ACTUALIZADO para incluir genero)
    public Usuario(Long id, String nombre, String apellido, String correo,
                   String contrasena, Integer telefono, String direccion, String genero, String rol) {
        this.id = id;
        this.nombre = nombre;
        this.apellido = apellido;
        this.correo = correo;
        this.contrasena = contrasena;
        this.telefono = telefono;
        this.direccion = direccion;
        this.genero = genero; 
        this.rol = rol;
    }

    // Getters y setters (ACTUALIZADOS)
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getApellido() { return apellido; }
    public void setApellido(String apellido) { this.apellido = apellido; }

    public String getCorreo() { return correo; }
    public void setCorreo(String correo) { this.correo = correo; }

    public String getContrasena() { return contrasena; }
    public void setContrasena(String contrasena) { this.contrasena = contrasena; }

    public Integer getTelefono() { return telefono; }
    public void setTelefono(Integer telefono) { this.telefono = telefono; }

    public String getDireccion() { return direccion; }
    public void setDireccion(String direccion) { this.direccion = direccion; }
    
    public String getGenero() { return genero; }
    public void setGenero(String genero) { this.genero = genero; }

    public String getRol() { return rol; }
    public void setRol(String rol) { this.rol = rol; }
}