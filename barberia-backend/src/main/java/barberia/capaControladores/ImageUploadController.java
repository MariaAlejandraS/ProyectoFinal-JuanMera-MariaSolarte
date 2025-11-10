package barberia.capaControladores;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:4200")
public class ImageUploadController {

    private final String UPLOAD_DIR = "src/main/resources/static/uploads/";

    @PostMapping("/upload")
    public ResponseEntity<Map<String, String>> uploadImage(@RequestParam("image") MultipartFile file) {
        Map<String, String> response = new HashMap<>();
        
        System.out.println("=== INICIANDO UPLOAD DE IMAGEN ===");
        System.out.println(" Archivo: " + file.getOriginalFilename());
        System.out.println(" Tamaño: " + file.getSize() + " bytes");
        System.out.println(" Tipo: " + file.getContentType());
        
        try {
            // Validaciones
            if (file.isEmpty()) {
                response.put("error", "El archivo está vacío");
                return ResponseEntity.badRequest().body(response);
            }

            String contentType = file.getContentType();
            if (contentType == null || !contentType.startsWith("image/")) {
                response.put("error", "Solo se permiten archivos de imagen");
                return ResponseEntity.badRequest().body(response);
            }

            if (file.getSize() > 2 * 1024 * 1024) {
                response.put("error", "La imagen no debe superar los 2MB");
                return ResponseEntity.badRequest().body(response);
            }

            // Crear directorio si no existe
            Path uploadPath = Paths.get(UPLOAD_DIR);
            System.out.println(" Ruta destino: " + uploadPath.toAbsolutePath());
            
            if (!Files.exists(uploadPath)) {
                System.out.println(" Creando directorio...");
                Files.createDirectories(uploadPath);
            }

            // Generar nombre único
            String originalFileName = file.getOriginalFilename();
            String fileExtension = "";
            if (originalFileName != null && originalFileName.contains(".")) {
                fileExtension = originalFileName.substring(originalFileName.lastIndexOf("."));
            }
            String uniqueFileName = UUID.randomUUID().toString() + fileExtension;
            
            System.out.println(" Guardando como: " + uniqueFileName);

            // Guardar archivo
            Path filePath = uploadPath.resolve(uniqueFileName);
            Files.copy(file.getInputStream(), filePath);

            // Verificar que se guardó
            boolean fileExists = Files.exists(filePath);
            System.out.println(" Archivo guardado: " + fileExists);
            System.out.println(" Ubicación: " + filePath.toAbsolutePath());

            String imageUrl = "http://localhost:5000/uploads/" + uniqueFileName;
            System.out.println(" URL generada: " + imageUrl);
            
            response.put("imageUrl", imageUrl);
            response.put("message", "Imagen subida correctamente");
            response.put("fileName", uniqueFileName);

            return ResponseEntity.ok(response);

        } catch (IOException e) {
            System.out.println(" ERROR: " + e.getMessage());
            e.printStackTrace();
            response.put("error", "Error al guardar la imagen: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        } catch (Exception e) {
            System.out.println(" ERROR INESPERADO: " + e.getMessage());
            e.printStackTrace();
            response.put("error", "Error inesperado: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }
}