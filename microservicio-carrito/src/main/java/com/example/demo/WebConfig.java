package com.example.demo; // O tu paquete de configuración real

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.http.HttpMethod; 

@Configuration
public class WebConfig implements WebMvcConfigurer{
    
    // 🔑 AÑADIDO: Configuración de CORS para el puerto 5173
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**") 
                .allowedOrigins("http://localhost:5173") 
                .allowedMethods(
                    HttpMethod.GET.name(), 
                    HttpMethod.POST.name(), 
                    HttpMethod.PUT.name(), 
                    HttpMethod.DELETE.name(), 
                    HttpMethod.OPTIONS.name() 
                ) 
                .allowedHeaders("*") 
                .allowCredentials(true); 
    }

    // Ya estaba: Configuración de recursos estáticos
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/images/**")
                .addResourceLocations("file:uploads/");
    }
}