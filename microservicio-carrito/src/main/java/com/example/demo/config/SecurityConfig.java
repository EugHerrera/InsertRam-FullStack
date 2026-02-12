package com.example.demo.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer; 
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity; 
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.crypto.password.PasswordEncoder; 
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder; 

@Configuration
@EnableWebSecurity 
public class SecurityConfig {

    // 🔑 Mantener el PasswordEncoder para la inicialización correcta de Spring Security
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(); 
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .cors(Customizer.withDefaults())
            .csrf(AbstractHttpConfigurer::disable) // Uso moderno de disable
            
            .authorizeHttpRequests(authorize -> authorize
                
                // 🔑 FIX DEFINITIVO DE AUTORIZACIÓN: Permitir TODAS las peticiones.
                // Esto deshabilita el filtro 403/401 y delega la seguridad en el Microservicio de Login.
                .requestMatchers("/**").permitAll() 
                
                // Asegurar que las peticiones OPTIONS (CORS preflight) pasen sin problemas
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                
                // Dado que "/**" ya es permitAll(), las siguientes líneas no son estrictamente necesarias
                // pero las mantenemos para claridad si se decide reintroducir la autenticación más tarde.
                .anyRequest().permitAll() 
            );

        return http.build();
    }
}