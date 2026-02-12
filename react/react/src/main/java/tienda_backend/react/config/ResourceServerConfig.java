package tienda_backend.react.config;


import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.nio.file.Path;
import java.nio.file.Paths;

@Configuration
public class ResourceServerConfig implements WebMvcConfigurer {

    /**
     * Configura Spring para servir archivos estáticos (imágenes) 
     * desde la carpeta 'uploads' cuando la URL es '/images/**'.
     */
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        
        // 1. Define la carpeta donde se guardan las imágenes (en la raíz del proyecto de Spring Boot)
        final String UPLOAD_DIR = "uploads/";
        
        // 2. Obtiene la ruta absoluta para que funcione en cualquier sistema operativo
        Path uploadPath = Paths.get(UPLOAD_DIR);
        String absolutePath = uploadPath.toFile().getAbsolutePath();
        
        // 3. Mapea la URL pública a la ubicación física (filesystem)
        // URL pública: http://localhost:8081/images/**
        // Ubicación física: [Ruta absoluta del proyecto]/uploads/
        registry.addResourceHandler("/images/**")
                // file:/// es el protocolo para rutas de archivos locales
                .addResourceLocations("file:///" + absolutePath.replace("\\", "/") + "/"); 
        
        // El .replace es una precaución para Windows, que usa barras invertidas.
    }
}