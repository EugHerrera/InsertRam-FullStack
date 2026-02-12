package tienda_backend.react.service.impl;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import org.springframework.transaction.annotation.Transactional;
import tienda_backend.react.entity.Producto;
import tienda_backend.react.repository.ProductoRepository;
import tienda_backend.react.service.ProductoService;


@Service
@Transactional
public class ProductoServiceImpl implements ProductoService{
    private final ProductoRepository repository;

    public ProductoServiceImpl(ProductoRepository repository) {
        this.repository = repository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<Producto> findAll() {
        return repository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Producto> findById(Long id) {
        return repository.findById(id);
    }

    @Override
    public Producto create(Producto p) {
        if (p.getPrecio() != null && p.getPrecio() < 0) {
            throw new IllegalArgumentException("El precio no puede ser negativo.");
        }
        // Asegura que el ID venga nulo para crear
        p.setId(null);
        return repository.save(p);
    }

    @Override
    public Producto update(Long id, Producto p) {
        Producto existente = repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Producto no encontrado con ID: " + id));
        if (p.getPrecio() != null && p.getPrecio() < 0) {
            throw new IllegalArgumentException("El precio no puede ser negativo.");
        }
        existente.setNombre(p.getNombre());
        existente.setPrecio(p.getPrecio());
        existente.setDescripcion(p.getDescripcion());
        return repository.save(existente);
    }

    @Override
    public void deleteById(Long id) {
        if (!repository.existsById(id)) {
            throw new IllegalArgumentException("Producto no encontrado con ID: " + id);
        }
        repository.deleteById(id);
    }
}



