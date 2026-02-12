package tienda_backend.react.service;

import java.util.List;
import java.util.Optional;

import tienda_backend.react.entity.Producto;

public interface ProductoService {
    List<Producto> findAll();
    Optional<Producto> findById(Long id);
    Producto create(Producto p);
    Producto update(Long id, Producto p);
    void deleteById(Long id);
}



