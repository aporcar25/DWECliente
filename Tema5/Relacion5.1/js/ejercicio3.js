import { arrArticulos } from "../modulos/articulos.mjs";

(function Main() {
    let enlaceCSS = document.createElement("link");
    enlaceCSS.rel = "stylesheet";
    enlaceCSS.href = "css/estilos.css";
    document.head.appendChild(enlaceCSS);

    let contenedor = document.createElement("div");
    contenedor.className = "contenedor";

    arrArticulos.forEach(articulo => {
        let caja = document.createElement("article");
        caja.className = "articulo";

        let titulo = document.createElement("h2");
        titulo.textContent = articulo.title;
        titulo.className = "titulo";

        let imagen = document.createElement("img");
        imagen.src = articulo.image;
        imagen.alt = articulo.title;
        imagen.className = "imagen";

        let categoria = document.createElement("p");
        categoria.textContent = "Categoría: " + articulo.category;
        categoria.className = "categoria";

        let precio = document.createElement("p");
        precio.textContent = "Precio: " + articulo.price + " €";
        precio.className = "precio";

        let descripcion = document.createElement("p");
        descripcion.textContent = articulo.description;
        descripcion.className = "descripcion";

        let valoracion = document.createElement("p");
        valoracion.textContent =
            "Valoración: " + articulo.rating.rate +
            " (" + articulo.rating.count + " opiniones)";
        valoracion.className = "valoracion";

        caja.appendChild(titulo); 
        caja.appendChild(imagen);
        caja.appendChild(categoria);
        caja.appendChild(precio);
        caja.appendChild(descripcion);
        caja.appendChild(valoracion);

        contenedor.appendChild(caja);
    });
    document.body.appendChild(contenedor);
})();