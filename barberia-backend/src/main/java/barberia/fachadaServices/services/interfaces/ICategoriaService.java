package barberia.fachadaServices.services.interfaces;

import java.util.List;
import barberia.fachadaServices.DTO.CategoriaDTORespuesta;

public interface ICategoriaService {
    public List<CategoriaDTORespuesta> findAll();
    public CategoriaDTORespuesta findById(Integer id);
}