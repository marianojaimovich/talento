const API_URL = "https://fakestoreapi.com/products"
let productosGlobales = [] 

fetch (API_URL)
    .then(response => response.json())
    .then(data => {
        productosGlobales = data;
        console.log("Productos obtenidos de la API:", productosGlobales);
    }); 

