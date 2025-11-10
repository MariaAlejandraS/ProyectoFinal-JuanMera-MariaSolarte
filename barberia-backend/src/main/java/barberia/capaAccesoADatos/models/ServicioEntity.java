package barberia.capaAccesoADatos.models;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ServicioEntity {
    private Integer id;
    private String nombre;
    private String descripcion;
    private Double precio;
    private Integer duracionMinutos;
    private Boolean estado;
    private LocalDateTime createAt;
    private CategoriaEntity objCategoria;
    private String imagenUrl;
}