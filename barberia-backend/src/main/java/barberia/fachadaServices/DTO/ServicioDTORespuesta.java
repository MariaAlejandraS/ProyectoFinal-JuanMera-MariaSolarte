package barberia.fachadaServices.DTO;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ServicioDTORespuesta {
    private Integer id;
    private String nombre;
    private String descripcion;
    private Double precio;
    private Integer duracionMinutos;
    private Boolean estado;
    private LocalDateTime createAt;
    private CategoriaDTORespuesta objCategoria;
    private String imagenUrl;
}