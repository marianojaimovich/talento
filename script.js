/*carro de compras
/* const productos = {objetos}
/* clase 11 practica
/* buscador */


function buscarPorId(lista, id) {
    for (const producto of lista) {
        if (producto.id === id) {
            return producto;
        }
    return null;}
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

/* clase 12 armar las cards y modo oscuro*/

const catalogo = []; // array de productos  luego lo vamos a traer de un backend publico


function crearCard(producto) {
    const card = document.createElement("div");
    card,classname  = "card";

    const nombre = document.createElement("h3");
    nombre.textContent = producto.titulo;

    const categoria = document.createElement("p");
    categoria.classname = "categoria";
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

    return card;
}

catalogo.forEach(producto => {
    const card = crearCard(producto);
    contendeor.appendChild(card);
} )  