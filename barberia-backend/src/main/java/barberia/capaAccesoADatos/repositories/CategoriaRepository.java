package barberia.capaAccesoADatos.repositories;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Collection;
import java.util.Optional;

import org.springframework.stereotype.Repository;

import barberia.capaAccesoADatos.repositories.conexion.ConexionBD;
import barberia.capaAccesoADatos.models.CategoriaEntity;

@Repository
public class CategoriaRepository {
    private final ConexionBD conexionABaseDeDatos;
    
    public CategoriaRepository() {
        conexionABaseDeDatos = new ConexionBD();
    }
    
    public Optional<Collection<CategoriaEntity>> findAll() {
        Collection<CategoriaEntity> categorias = new ArrayList<>();
        String sql = "SELECT id, nombreCategoria FROM categorias ORDER BY nombreCategoria";
        
        try (var statement = conexionABaseDeDatos.getConnection().createStatement();
             ResultSet resultSet = statement.executeQuery(sql)) {
            
            while (resultSet.next()) {
                CategoriaEntity categoria = new CategoriaEntity();
                categoria.setId(resultSet.getInt("id"));
                categoria.setNombreCategoria(resultSet.getString("nombreCategoria"));
                categorias.add(categoria);
            }
            return Optional.of(categorias);
            
        } catch (SQLException e) {
            System.err.println("Error al listar categorías: " + e.getMessage());
            return Optional.empty();
        }
    }
    
    public Optional<CategoriaEntity> findById(Integer id) {
        String sql = "SELECT id, nombreCategoria FROM categorias WHERE id = ?";
        
        try (var statement = conexionABaseDeDatos.getConnection().prepareStatement(sql)) {
            statement.setInt(1, id);
            ResultSet resultSet = statement.executeQuery();
            
            if (resultSet.next()) {
                CategoriaEntity categoria = new CategoriaEntity();
                categoria.setId(resultSet.getInt("id"));
                categoria.setNombreCategoria(resultSet.getString("nombreCategoria"));
                return Optional.of(categoria);
            }
            return Optional.empty();
            
        } catch (SQLException e) {
            System.err.println("Error al buscar categoría con ID " + id + ": " + e.getMessage());
            return Optional.empty();
        }
    }
}