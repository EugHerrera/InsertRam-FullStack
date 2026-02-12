package tienda_backend.react;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import tienda_backend.react.entity.Producto;
import tienda_backend.react.repository.ProductoRepository;

import java.util.Arrays; // Importar para crear listas fácilmente

@Component
public class DataLoader implements CommandLineRunner {

    private final ProductoRepository repo;

    public DataLoader(ProductoRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) throws Exception {

        // Evitar duplicados
        if (repo.count() > 0) return;

        // Producto 1: Notebook HP
        repo.save(new Producto(
                " Notebook HP 15-fc0031la\"",
                "AMD Ryzen 7 ,16GB RAM ,1TB SSD ,15.6I",
                599990.0,
                Arrays.asList("https://www.abc.cl/dw/image/v2/BCPP_PRD/on/demandware.static/-/Sites-master-catalog/default/dw07186afc/images/large/28830670.jpg?sw=1200&sh=1200&sm=fit",
                "https://www.abc.cl/dw/image/v2/BCPP_PRD/on/demandware.static/-/Sites-master-catalog/default/dw9515d91e/images/large/1CC28830670.jpg?sw=1200&sh=1200&sm=fit",
                "https://www.abc.cl/dw/image/v2/BCPP_PRD/on/demandware.static/-/Sites-master-catalog/default/dwe5b27444/images/large/2CC28830670.jpg?sw=1200&sh=1200&sm=fit"
                    
                )
        ));

        // Producto 2: Audífonos SONY (URLs corregidas)
        repo.save(new Producto(
                "Audífonos Bluetooth SONY WH-ULT900N",
                "Headset over-ear, cancelación de ruido, 30h batería",
                139990.0,
                Arrays.asList(
                    "https://media.falabella.com/falabellaCL/130266098_01/w=1500,h=1500,fit=pad",
                    "https://media.falabella.com/falabellaCL/130266098_02/w=1500,h=1500,fit=pad", // Vista lateral real
                    "https://media.falabella.com/falabellaCL/130266098_04/w=1500,h=1500,fit=pad"  // Estuche real
                )
        ));

        // Producto 3: Mouse Gamer (URLs corregidas)
        repo.save(new Producto(
                "Mouse Gamer RGB 6 botones",
                "3 niveles DPI, RGB, USB",
                19990.0,
                Arrays.asList(
                    "https://melollevo.cl/cdn/shop/files/5b4fbbd1-0690-46e7-9f92-aa23711ecb5b.jpg?v=1748825528&width=1517",
                    "https://melollevo.cl/cdn/shop/files/40f64b6d-03cc-443c-afbf-c91d3b5c0298.jpg?v=1748825411&width=1500"// Vista superior real
                )
        ));

        // Producto 4: Teclado Mecánico (URLs locales - dependientes de Spring Boot)
        repo.save(new Producto(
                "Teclado Mecánico RGB",
                "RGB, USB, switches blue",
                49990.0,
                Arrays.asList(
                    "https://m.media-amazon.com/images/I/713l5NF-c-L._AC_SL1500_.jpg", 
                    "https://m.media-amazon.com/images/I/81bqdpgdLeL._AC_SL1500_.jpg", 
                    "https://m.media-amazon.com/images/I/71+XHESMCJL._AC_SL1500_.jpg"  
                )
        ));

        // Producto 5: Monitor 27" Full HD
        repo.save(new Producto(
                "Monitor 27\" Full HD",
                "Pantalla 27 pulgadas Full HD",
                89990.0,
                Arrays.asList(
                    "https://media.falabella.com/falabellaCL/133722045_01/w=650,h=650,fit=pad",
                    "https://media.falabella.com/falabellaCL/133722045_02/w=650,h=650,fit=pad" 
                )
        ));

        // Producto 6: Cámara Web 1080p
        repo.save(new Producto(
                "Cámara Web 1080p",
                "Full HD, micrófono, enfoque automático",
                29990.0,
                Arrays.asList(
                    "https://www.winpy.cl/files/20860-8115-960-001280.jpg",
                    "https://www.winpy.cl/files/20860-7081-960-001280_2.jpg"
                )
        ));
    }
}