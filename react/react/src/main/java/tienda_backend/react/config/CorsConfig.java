package tienda_backend.react.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import org.springframework.http.HttpMethod; 

@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**") 
                // 🛑 ESTA LÍNEA DEBE USAR EL PUERTO EXPLÍCITO DE REACT, NO EL "*"
                .allowedOrigins("http://localhost:5173") 
                
                .allowedMethods(
                    HttpMethod.GET.name(), 
                    HttpMethod.POST.name(), 
                    HttpMethod.PUT.name(), 
                    HttpMethod.DELETE.name(), 
                    HttpMethod.OPTIONS.name() 
                ) 
                .allowedHeaders("*") 
                .allowCredentials(true); // Se mantiene en true
    }
}