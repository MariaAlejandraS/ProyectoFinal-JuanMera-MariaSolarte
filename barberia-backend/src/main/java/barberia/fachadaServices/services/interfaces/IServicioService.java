package barberia.fachadaServices.services.interfaces;

import java.util.List;
import barberia.fachadaServices.DTO.ServicioDTORespuesta;
import barberia.fachadaServices.DTO.ServicioDTOPeticion;

public interface IServicioService {
    public List<ServicioDTORespuesta> findAll();
    public ServicioDTORespuesta findById(Integer id);
    public ServicioDTORespuesta save(ServicioDTOPeticion servicio);
    public ServicioDTORespuesta update(Integer id, ServicioDTOPeticion servicio);
    public boolean delete(Integer id);
    public List<ServicioDTORespuesta> findByCategoria(Integer idCategoria);
}