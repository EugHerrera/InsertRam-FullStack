package tienda_backend.react.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import tienda_backend.react.entity.Producto;

@Repository
public interface ProductoRepository extends JpaRepository<Producto, Long> {
}
