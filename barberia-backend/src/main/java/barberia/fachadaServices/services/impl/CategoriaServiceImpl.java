package barberia.fachadaServices.services.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import barberia.capaAccesoADatos.repositories.CategoriaRepository;
import barberia.fachadaServices.DTO.CategoriaDTORespuesta;
import barberia.fachadaServices.services.interfaces.ICategoriaService;
import org.modelmapper.ModelMapper;

@Service
@Transactional
public class CategoriaServiceImpl implements ICategoriaService {
    
    private final CategoriaRepository servicioAccesoBaseDatos;
    private final ModelMapper modelMapper;
    
    public CategoriaServiceImpl(CategoriaRepository servicioAccesoBaseDatos, ModelMapper modelMapper) {
        this.servicioAccesoBaseDatos = servicioAccesoBaseDatos;
        this.modelMapper = modelMapper;
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<CategoriaDTORespuesta> findAll() {
        return servicioAccesoBaseDatos.findAll()
                .orElseThrow(() -> new RuntimeException("Error al obtener categorías"))
                .stream()
                .map(categoria -> modelMapper.map(categoria, CategoriaDTORespuesta.class))
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public CategoriaDTORespuesta findById(Integer id) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("ID de categoría inválido: " + id);
        }
        
        return servicioAccesoBaseDatos.findById(id)
                .map(categoria -> modelMapper.map(categoria, CategoriaDTORespuesta.class))
                .orElseThrow(() -> new RuntimeException("Categoría no encontrada con ID: " + id));
    }
}