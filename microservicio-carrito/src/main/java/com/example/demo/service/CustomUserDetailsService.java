package com.example.demo.service;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.Set;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    public CustomUserDetailsService() {
        // Constructor vacío
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        
        // Convertimos a minúsculas para una comparación flexible
        String userLower = username.toLowerCase();
        String role = "USER"; // Rol por defecto

        // 1. **ASIGNACIÓN DE ROLES BASADA EN NOMBRE/CORREO**
        if (userLower.contains("admin") || userLower.contains("admin@")) {
             role = "ADMIN";
        } else if (userLower.contains("eugenio") || userLower.contains("cliente")) {
             role = "USER";
        } 
        
        // 2. **VALIDACIÓN Y CONSTRUCCIÓN**
        // Si el usuario es reconocido, asignamos el rol.
        if (role.equals("ADMIN") || role.equals("USER")) {
             Set<GrantedAuthority> authorities = Collections.singleton(
                new SimpleGrantedAuthority("ROLE_" + role) 
             );
             // Contraseña vacía porque no estamos verificando la DB aquí, 
             // solo pasando la autorización de roles.
             return new User(username, "", authorities); 
        }
        
        throw new UsernameNotFoundException("Usuario no encontrado en el contexto de ventas: " + username);
    }
}