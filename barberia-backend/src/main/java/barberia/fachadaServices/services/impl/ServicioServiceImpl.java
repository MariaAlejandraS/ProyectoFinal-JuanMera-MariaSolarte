package barberia.fachadaServices.services.impl;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import barberia.capaAccesoADatos.repositories.ServicioRepository;
import barberia.fachadaServices.DTO.ServicioDTORespuesta;
import barberia.fachadaServices.DTO.ServicioDTOPeticion;
import barberia.fachadaServices.services.interfaces.IServicioService;
import barberia.capaAccesoADatos.models.ServicioEntity;
import barberia.capaAccesoADatos.models.CategoriaEntity;
import org.modelmapper.ModelMapper;

@Service
@Transactional
public class ServicioServiceImpl implements IServicioService {
    
    private final ServicioRepository servicioAccesoBaseDatos;
    private final ModelMapper modelMapper;
    
    public ServicioServiceImpl(ServicioRepository servicioAccesoBaseDatos, ModelMapper modelMapper) {
        this.servicioAccesoBaseDatos = servicioAccesoBaseDatos;
        this.modelMapper = modelMapper;
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<ServicioDTORespuesta> findAll() {
        return servicioAccesoBaseDatos.findAll()
                .orElseThrow(() -> new RuntimeException("Error al obtener servicios"))
                .stream()
                .map(servicio -> modelMapper.map(servicio, ServicioDTORespuesta.class))
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public ServicioDTORespuesta findById(Integer id) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("ID de servicio inválido: " + id);
        }
        
        ServicioEntity servicioEntity = servicioAccesoBaseDatos.findById(id)
                .orElseThrow(() -> new RuntimeException("Servicio no encontrado con ID: " + id));
        return modelMapper.map(servicioEntity, ServicioDTORespuesta.class);
    }
    
    @Override
    public ServicioDTORespuesta save(ServicioDTOPeticion servicio) {
        if (servicio == null) {
            throw new IllegalArgumentException("El servicio no puede ser nulo");
        }
        
        ServicioEntity servicioEntity = this.modelMapper.map(servicio, ServicioEntity.class);
        servicioEntity.setEstado(servicio.getEstado() != null ? servicio.getEstado() : true);
        servicioEntity.setCreateAt(LocalDateTime.now());
        
        // Mapear la categoría desde el DTO
        if (servicio.getObjCategoria() != null) {
            CategoriaEntity categoria = new CategoriaEntity();
            categoria.setId(servicio.getObjCategoria().getId());
            servicioEntity.setObjCategoria(categoria);
        }
        
        ServicioEntity objServicioEntity = this.servicioAccesoBaseDatos.save(servicioEntity);
        return this.modelMapper.map(objServicioEntity, ServicioDTORespuesta.class);
    }
    
    @Override
    public ServicioDTORespuesta update(Integer id, ServicioDTOPeticion servicio) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("ID de servicio inválido: " + id);
        }
        
        if (servicio == null) {
            throw new IllegalArgumentException("El servicio no puede ser nulo");
        }
        
        // Verificar que el servicio existe
        ServicioEntity servicioExistente = servicioAccesoBaseDatos.findById(id)
                .orElseThrow(() -> new RuntimeException("Servicio no encontrado con ID: " + id));
        
        // Mapear los nuevos datos
        ServicioEntity servicioEntity = this.modelMapper.map(servicio, ServicioEntity.class);
        servicioEntity.setId(id);
        servicioEntity.setEstado(servicio.getEstado() != null ? servicio.getEstado() : servicioExistente.getEstado());
        servicioEntity.setCreateAt(servicioExistente.getCreateAt());
        
        // Mapear la categoría desde el DTO
        if (servicio.getObjCategoria() != null) {
            CategoriaEntity categoria = new CategoriaEntity();
            categoria.setId(servicio.getObjCategoria().getId());
            servicioEntity.setObjCategoria(categoria);
        } else {
            servicioEntity.setObjCategoria(servicioExistente.getObjCategoria());
        }
        
        ServicioEntity objServicioEntity = this.servicioAccesoBaseDatos.update(id, servicioEntity)
                .orElseThrow(() -> new RuntimeException("Error al actualizar servicio con ID: " + id));
        
        return this.modelMapper.map(objServicioEntity, ServicioDTORespuesta.class);
    }
    
    @Override
    public boolean delete(Integer id) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("ID de servicio inválido: " + id);
        }
        
        // Verificar que el servicio existe antes de eliminar
        servicioAccesoBaseDatos.findById(id)
                .orElseThrow(() -> new RuntimeException("Servicio no encontrado con ID: " + id));
        
        return servicioAccesoBaseDatos.delete(id);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<ServicioDTORespuesta> findByCategoria(Integer idCategoria) {
        if (idCategoria == null || idCategoria <= 0) {
            throw new IllegalArgumentException("ID de categoría inválido: " + idCategoria);
        }
        
        return servicioAccesoBaseDatos.findByCategoria(idCategoria)
                .orElseThrow(() -> new RuntimeException("Error al obtener servicios por categoría"))
                .stream()
                .map(servicio -> modelMapper.map(servicio, ServicioDTORespuesta.class))
                .collect(Collectors.toList());
    }
}