/*carro de compras
/* const productos = {objetos}
/* clase 11 practica
/* buscador */
/*

function buscarPorId(lista, id) {
    for (const producto of lista) {
        if (producto.id === id) {
            return producto;
        }
    }
    return null;
}

function filtrarPorCategoria(lista, categoria) {
    const productosFiltrados = [];
    for (const producto of lista) {
        if (producto.categoria === categoria) {
            productosFiltrados.push(producto);
        }
    }
    return productosFiltrados;
}

function obtenerDisponibles(lista) {
    const productosDisponibles = [];
    for (const producto of lista) {
        if (producto.disponible) {
            productosDisponibles.push(producto);
        }
    }
    return productosDisponibles;
}   

function agregaralCarrito (carrito, producto) {
    for (const item of carrito)
    {if (item.id    === producto.id) {
        item.cantidad++;
        return;
    }}

    carrito.push({
        id: producto.id,
        titulo: producto.titulo,
        precio: producto.precio,
        cantidad: 1})
    };
   

    const carrito = [];

/* clase 12 armar las cards y modo oscuro

const catalogo = [{
    id: 1,
    titulo: "Producto 1",
    precio: 100,
    categoria: "Electrónica",
    descripcion: "Descripción del producto 1",
    disponible: true
}]; // array de productos  luego lo vamos a traer de un backend publico


function crearCard(producto) {
    const card = document.createElement("div");
    card.className  = "card";

    const nombre = document.createElement("h3");
    nombre.textContent = producto.titulo;

    const categoria = document.createElement("p");
    categoria.className = "categoria";
    categoria.textContent = producto.categoria;

    const precio = document.createElement("p");
    precio.textContent = `$${producto.precio}`;

    const descripcion = document.createElement("p");
    descripcion.textContent = producto.descripcion;

    const button = document.createElement("button");
    button.textContent = "Agregar al carrito";

    button.addEventListener("click", () => {  }) ;

    card.appendChild(nombre);
    card.appendChild(categoria);
    card.appendChild(precio);
    card.appendChild(descripcion);
    card.appendChild(button);
    return card;
}

catalogo.forEach(producto => {
    const card = crearCard(producto);
    contenedor.appendChild(card);
} )  
*/

/*TOAST¨*/
function mostrarToast(mensaje) {
    const toast = document.getElementById("toast");
    const toastMensaje = document.getElementById("toastMensaje");
    toastMensaje.textContent = mensaje;
    toast.classList.add("visible");  
    setTimeout(ocultarToast, 2500);}

    function ocultarToast() { 
        document.getElementById("toast").classList.remove("visible");
    }

    document.addEventListener ("DOMContentLoaded", () => {
        const btnCerrar = document. querySelector(".toast-custom button");
            btnCerrar.addEventListener("click", ocultarToast);
        });

            


    /*CARRITO CORREGIDO*/
    function buscarPorId(lista, id) {
    for (const producto of lista) {
        if (producto.id === id) {
            return producto;
        }
    }
    return null; // Corregido: va fuera del bucle for
}

function filtrarPorCategoria(lista, categoria) {
    const productosFiltrados = [];
    for (const producto of lista) {
        if (producto.categoria === categoria) {
            productosFiltrados.push(producto);
        }
    }
    return productosFiltrados;
}

function obtenerDisponibles(lista) {
    const productosDisponibles = [];
    for (const producto of lista) {
        if (producto.disponible) {
            productosDisponibles.push(producto);
        }
    }
    return productosDisponibles;
}

function agregaralCarrito(carrito, producto) {
    for (const item of carrito) {
        if (item.id === producto.id) {
            item.cantidad++;
            return;
        }
    }

    carrito.push({
        id: producto.id,
        titulo: producto.titulo,
        precio: producto.precio,
        cantidad: 1
    });
}

const carrito = [];

/* clase 12 armar las cards y modo oscuro */

const catalogo = [
  {
    id: 1,
    titulo: "Auriculares Inalámbricos Sony WH-CH520",
    categoria: "Electrónica",
    precio: 100,
    descripcion: "Auriculares Bluetooth supraaurales con hasta 50 horas de batería, carga rápida y micrófono integrado para llamadas."
  },
  {
    id: 2,
    titulo: "Cafetera Express Oster PrimaLatte",
    categoria: "Hogar",
    precio: 240,
    descripcion: "Cafetera automática con bomba italiana de 15 bares, espumador de leche integrado y compatible con café molido o cápsulas."
  },
  {
    id: 3,
    titulo: "Zapatillas Running Nike Revolution 7",
    categoria: "Deportes",
    precio: 85,
    descripcion: "Calzado deportivo ligero con entresuela de espuma suave, malla transpirable y suela de tracción durable para asfalto."
  },
  {
    id: 4,
    titulo: "Monitor LED LG 24\" Full HD IPS",
    categoria: "Electrónica",
    precio: 165,
    descripcion: "Pantalla de 24 pulgadas con panel IPS, tasa de refresco de 100Hz, bordes ultrafinos y tecnología AMD FreeSync."
  },
  {
    id: 5,
    titulo: "Campera Rompevientos Columbia Flash Forward",
    categoria: "Ropa",
    precio: 95,
    descripcion: "Chaqueta ligera resistente al agua y al viento, con capucha ajustable, bolsillos con cierre y puños elásticos."
  },
  {
    id: 6,
    titulo: "Teclado Mecánico Logitech G413 SE",
    categoria: "Electrónica",
    precio: 90,
    descripcion: "Teclado gaming con switches mecánicos táctiles, cubierta superior de aluminio cepillado y retroiluminación LED blanca."
  },
  {
    id: 7,
    titulo: "Freidora de Aire Philips Essential 4.1L",
    categoria: "Hogar",
    precio: 135,
    descripcion: "Freidora sin aceite con tecnología Rapid Air, panel digital táctil con 7 programas preestablecidos y canasta antiadherente."
  },
  {
    id: 8,
    titulo: "Mochila Urbana Samsonite Guardit 2.0",
    categoria: "Accesorios",
    precio: 75,
    descripcion: "Mochila acolchada con compartimento para notebook de hasta 15.6 pulgadas, bolsillo organizador y respaldo ergonómico."
  },
  {
    id: 9,
    titulo: "Parlante Portátil JBL Flip 6",
    categoria: "Electrónica",
    precio: 130,
    descripcion: "Altavoz Bluetooth resistente al agua y al polvo (IP67) con sonido potente de dos vías y 12 horas de reproducción."
  },
  {
    id: 10,
    titulo: "Juego de Sábanas 300 Hilos Algodón Egipcio",
    categoria: "Hogar",
    precio: 65,
    descripcion: "Juego de 4 piezas tamaño Queen confeccionado en 100% algodón peinado suave, transpirable y de fácil planchado."
  },
  {
    id: 11,
    titulo: "Mancuernas Hexagonales Recubiertas 10 kg (Par)",
    categoria: "Deportes",
    precio: 70,
    descripcion: "Par de pesas de hierro fundido con recubrimiento de goma de alta densidad y agarre cromado antideslizante."
  },
  {
    id: 12,
    titulo: "Smartwatch Xiaomi Redmi Watch 4",
    categoria: "Electrónica",
    precio: 110,
    descripcion: "Reloj inteligente con pantalla AMOLED de 1.97 pulgadas, GPS integrado, monitoreo cardíaco 24/7 y resistencia al agua 5 ATM."
  }
];



function crearCard(producto) {
    const card = document.createElement("div");
    card.className = "card"; // Corregido: punto y N mayúscula

    const nombre = document.createElement("h3");
    nombre.textContent = producto.titulo;

    const categoria = document.createElement("p");
    categoria.className = "categoria"; // Corregido: N mayúscula
    categoria.textContent = producto.categoria;

    const precio = document.createElement("p");
    precio.textContent = `$${producto.precio}`;

    const descripcion = document.createElement("p");
    descripcion.textContent = producto.descripcion;

    const button = document.createElement("button");
    button.textContent = "Agregar al carrito";

    // Conectamos el carrito y el toast que armaste antes
    button.addEventListener("click", () => {
        agregaralCarrito(carrito, producto);
        mostrarToast(`Agregaste ${producto.titulo} al carrito`);
        console.log(carrito); // Para que veas en consola cómo se actualiza
    });

    card.appendChild(nombre);
    card.appendChild(categoria);
    card.appendChild(precio);
    card.appendChild(descripcion);
    card.appendChild(button); // Corregido: faltaba agregar el botón

    return card;
}

// Corregido: obtenemos el contenedor del HTML
const contenedor = document.getElementById("contenedor-productos");

catalogo.forEach(producto => {
    const card = crearCard(producto);
    contenedor.appendChild(card);
});