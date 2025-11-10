package barberia.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.nio.file.Path;
import java.nio.file.Paths;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Configurar directorio de uploads
        Path uploadDir = Paths.get("src/main/resources/static/uploads/").toAbsolutePath().normalize();
        
        System.out.println(" Configurando recursos estáticos...");
        System.out.println(" Ruta uploads: " + uploadDir.toString());
        
        registry.addResourceHandler("/uploads/**")
                .addResourceLocations("file:" + uploadDir.toString() + "/");
        
        // También servir desde classpath
        registry.addResourceHandler("/static/**")
                .addResourceLocations("classpath:/static/");
                
        System.out.println(" Recursos estáticos configurados");
    }
}