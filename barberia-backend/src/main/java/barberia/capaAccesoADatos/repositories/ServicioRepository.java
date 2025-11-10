package barberia.capaAccesoADatos.repositories;

import java.sql.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collection;
import java.util.Optional;

import org.springframework.stereotype.Repository;

import barberia.capaAccesoADatos.repositories.conexion.ConexionBD;
import barberia.capaAccesoADatos.models.ServicioEntity;
import barberia.capaAccesoADatos.models.CategoriaEntity;

@Repository
public class ServicioRepository {
    private final ConexionBD conexionABaseDeDatos;
    
    public ServicioRepository() {
        conexionABaseDeDatos = new ConexionBD();
    }
    
    public Optional<Collection<ServicioEntity>> findAll() {
        Collection<ServicioEntity> servicios = new ArrayList<>();
        String sql = "SELECT s.*, c.id as cat_id, c.nombreCategoria " +
                    "FROM servicios s LEFT JOIN categorias c ON s.idCategoria = c.id";
        
        try (var statement = conexionABaseDeDatos.getConnection().createStatement();
             ResultSet resultSet = statement.executeQuery(sql)) {
            
            while (resultSet.next()) {
                servicios.add(mapearServicio(resultSet));
            }
            return Optional.of(servicios);
            
        } catch (SQLException e) {
            System.err.println("Error al listar servicios: " + e.getMessage());
            return Optional.empty();
        }
    }
    
    public Optional<ServicioEntity> findById(Integer id) {
        String sql = "SELECT s.*, c.id as cat_id, c.nombreCategoria " +
                    "FROM servicios s LEFT JOIN categorias c ON s.idCategoria = c.id WHERE s.id = ?";
        
        try (PreparedStatement statement = conexionABaseDeDatos.getConnection().prepareStatement(sql)) {
            statement.setInt(1, id);
            ResultSet resultSet = statement.executeQuery();
            
            if (resultSet.next()) {
                return Optional.of(mapearServicio(resultSet));
            }
            return Optional.empty();
            
        } catch (SQLException e) {
            System.err.println("Error al buscar servicio con ID " + id + ": " + e.getMessage());
            return Optional.empty();
        }
    }
    
    public ServicioEntity save(ServicioEntity objServicio) {
        String sql = "INSERT INTO servicios (nombre, descripcion, precio, duracionMinutos, estado, createAt, idCategoria, imagenUrl) " +
                    "VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
        
        try (PreparedStatement statement = conexionABaseDeDatos.getConnection().prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            statement.setString(1, objServicio.getNombre());
            statement.setString(2, objServicio.getDescripcion());
            statement.setDouble(3, objServicio.getPrecio());
            statement.setInt(4, objServicio.getDuracionMinutos());
            statement.setBoolean(5, objServicio.getEstado());
            
            if (objServicio.getCreateAt() != null) {
                statement.setTimestamp(6, Timestamp.valueOf(objServicio.getCreateAt()));
            } else {
                statement.setTimestamp(6, Timestamp.valueOf(LocalDateTime.now()));
            }
            
            statement.setInt(7, objServicio.getObjCategoria().getId());
            statement.setString(8, objServicio.getImagenUrl());
            
            int affectedRows = statement.executeUpdate();
            
            if (affectedRows > 0) {
                try (ResultSet generatedKeys = statement.getGeneratedKeys()) {
                    if (generatedKeys.next()) {
                        objServicio.setId(generatedKeys.getInt(1));
                    }
                }
            }
            return objServicio;
            
        } catch (SQLException e) {
            System.err.println("Error al guardar servicio: " + e.getMessage());
            throw new RuntimeException("Error al guardar servicio en la base de datos", e);
        }
    }
    
    public Optional<ServicioEntity> update(Integer id, ServicioEntity objServicio) {
        String sql = "UPDATE servicios SET nombre = ?, descripcion = ?, precio = ?, duracionMinutos = ?, " +
                    "estado = ?, idCategoria = ?, imagenUrl = ? WHERE id = ?";
        
        try (PreparedStatement statement = conexionABaseDeDatos.getConnection().prepareStatement(sql)) {
            statement.setString(1, objServicio.getNombre());
            statement.setString(2, objServicio.getDescripcion());
            statement.setDouble(3, objServicio.getPrecio());
            statement.setInt(4, objServicio.getDuracionMinutos());
            statement.setBoolean(5, objServicio.getEstado() != null ? objServicio.getEstado() : true);
            statement.setInt(6, objServicio.getObjCategoria().getId());
            statement.setString(7, objServicio.getImagenUrl());
            statement.setInt(8, id);
            
            int affectedRows = statement.executeUpdate();
            if (affectedRows > 0) {
                objServicio.setId(id);
                return Optional.of(objServicio);
            }
            return Optional.empty();
            
        } catch (SQLException e) {
            System.err.println("Error al actualizar servicio con ID " + id + ": " + e.getMessage());
            throw new RuntimeException("Error al actualizar servicio", e);
        }
    }
    
    public boolean delete(Integer id) {
        String sql = "DELETE FROM servicios WHERE id = ?";
        
        try (PreparedStatement statement = conexionABaseDeDatos.getConnection().prepareStatement(sql)) {
            statement.setInt(1, id);
            int affectedRows = statement.executeUpdate();
            return affectedRows > 0;
            
        } catch (SQLException e) {
            System.err.println("Error al eliminar servicio con ID " + id + ": " + e.getMessage());
            throw new RuntimeException("Error al eliminar servicio", e);
        }
    }
    
    public Optional<Collection<ServicioEntity>> findByCategoria(Integer idCategoria) {
        Collection<ServicioEntity> servicios = new ArrayList<>();
        String sql = "SELECT s.*, c.id as cat_id, c.nombreCategoria " +
                    "FROM servicios s LEFT JOIN categorias c ON s.idCategoria = c.id " +
                    "WHERE s.idCategoria = ?";
        
        try (PreparedStatement statement = conexionABaseDeDatos.getConnection().prepareStatement(sql)) {
            statement.setInt(1, idCategoria);
            ResultSet resultSet = statement.executeQuery();
            
            while (resultSet.next()) {
                servicios.add(mapearServicio(resultSet));
            }
            return Optional.of(servicios);
            
        } catch (SQLException e) {
            System.err.println("Error al buscar servicios por categoría " + idCategoria + ": " + e.getMessage());
            return Optional.empty();
        }
    }
    
    private ServicioEntity mapearServicio(ResultSet resultSet) throws SQLException {
        ServicioEntity servicio = new ServicioEntity();
        servicio.setId(resultSet.getInt("id"));
        servicio.setNombre(resultSet.getString("nombre"));
        servicio.setDescripcion(resultSet.getString("descripcion"));
        servicio.setPrecio(resultSet.getDouble("precio"));
        servicio.setDuracionMinutos(resultSet.getInt("duracionMinutos"));
        servicio.setEstado(resultSet.getBoolean("estado"));
        
        Timestamp createAtTimestamp = resultSet.getTimestamp("createAt");
        if (createAtTimestamp != null) {
            servicio.setCreateAt(createAtTimestamp.toLocalDateTime());
        }
        
        servicio.setImagenUrl(resultSet.getString("imagenUrl"));
        
        CategoriaEntity categoria = new CategoriaEntity();
        categoria.setId(resultSet.getInt("cat_id"));
        categoria.setNombreCategoria(resultSet.getString("nombreCategoria"));
        servicio.setObjCategoria(categoria);
        
        return servicio;
    }
}