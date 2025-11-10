package barberia.fachadaServices.DTO;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ServicioDTOPeticion {
    
    @NotBlank(message = "El nombre es obligatorio")
    private String nombre;
    
    private String descripcion;
    
    @NotNull(message = "El precio es obligatorio")
    @Positive(message = "El precio debe ser mayor a 0")
    private Double precio;
    
    @Positive(message = "La duración debe ser mayor a 0")
    private Integer duracionMinutos;
    
    private Boolean estado;
    
    @NotNull(message = "La categoría es obligatoria")
    private CategoriaDTOPeticion objCategoria;
    
    private String imagenUrl;
}