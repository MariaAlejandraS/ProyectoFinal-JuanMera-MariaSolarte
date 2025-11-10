package barberia.fachadaServices.DTO;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CategoriaDTOPeticion {
    
    @NotNull(message = "El ID de categoría es obligatorio")
    private Integer id;
}