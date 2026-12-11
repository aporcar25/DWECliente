import db from '../data/recetas_daw.json' with { type: 'json' };

let recetas = db.recetas;

let buscador = document.getElementById("buscador");
let filtroCategoria = document.getElementById("filtroCategoria");
let filtroDificultad = document.getElementById("filtroDificultad");
let orden = document.getElementById("orden");
let botonRestablecer = document.getElementById("botonRestablecer");
let contenedor = document.getElementById("contenedor");
let contador = document.getElementById("contador");
let detalle = document.getElementById("detalle");
let contenidoDetalle = document.getElementById("contenidoDetalle");
let botonCerrar = document.getElementById("botonCerrar");

function cargarCategorias() {
    let categorias = new Set();

    recetas.forEach((receta) => {
        categorias.add(receta.categoria);
    });

    categorias.forEach((categoria) => {
        let opcion = document.createElement("option");
        opcion.value = categoria;
        opcion.textContent = categoria;
        filtroCategoria.appendChild(opcion);
    });
}

function pintarRecetas(lista) {
    contenedor.innerHTML = "";

    contador.textContent = "Recetas encontradas: " + lista.length;

    if (lista.length == 0) {
        contenedor.innerHTML = "<p>Sin resultados</p>";
        return;
    }

    lista.forEach((receta) => {
        let tarjeta = document.createElement("div");
        tarjeta.innerHTML = `
            <h2>${receta.nombre}</h2>
            <p><strong>Categoría:</strong> ${receta.categoria}</p>
            <p><strong>Dificultad:</strong> ${receta.dificultad}</p>
            <p><strong>Tiempo:</strong> ${receta.tiempoTotal} min</p>
            <p><strong>Valoración:</strong> ${receta.valoracion}</p>
            <p>${receta.descripcion}</p>
        `;

        let boton = document.createElement("button");
        boton.textContent = "Ver receta";
        boton.addEventListener("click", () => {
            mostrarDetalle(receta);
        });

        tarjeta.appendChild(boton);
        contenedor.appendChild(tarjeta);
    });
}

function filtrarRecetas() {
    let texto = buscador.value.toLowerCase();
    let categoria = filtroCategoria.value;
    let dificultad = filtroDificultad.value;

    let resultado = recetas.filter((receta) => {
        let coincideNombre = receta.nombre.toLowerCase().includes(texto);
        let coincideCategoria = categoria == "" || receta.categoria == categoria;
        let coincideDificultad = dificultad == "" || receta.dificultad == dificultad;

        return coincideNombre && coincideCategoria && coincideDificultad;
    });

    return resultado;
}

function ordenarRecetas(lista) {
    let copia = lista.slice();

    if (orden.value == "nombre") {
        copia.sort((a, b) => a.nombre.localeCompare(b.nombre));
    } else if (orden.value == "tiempo") {
        copia.sort((a, b) => a.tiempoTotal - b.tiempoTotal);
    } else if (orden.value == "valoracion") {
        copia.sort((a, b) => b.valoracion - a.valoracion);
    }

    return copia;
}

function mostrarDetalle(receta) {
    let ingredientes = "";
    receta.ingredientes.forEach((ingrediente) => {
        ingredientes += `<li>${ingrediente.nombre}: ${ingrediente.cantidad} ${ingrediente.unidad}</li>`;
    });

    let pasos = "";
    receta.pasos.forEach((paso) => {
        pasos += `<li>${paso}</li>`;
    });

    let alergenos = "Ninguno";
    if (receta.alergenos.length > 0) {
        alergenos = receta.alergenos.join(", ");
    }

    contenidoDetalle.innerHTML = `
        <h2>${receta.nombre}</h2>
        <p><strong>Raciones:</strong> ${receta.raciones}</p>
        <h3>Ingredientes</h3>
        <ul>${ingredientes}</ul>
        <h3>Pasos</h3>
        <ol>${pasos}</ol>
        <p><strong>Alérgenos:</strong> ${alergenos}</p>
    `;

    detalle.classList.remove("oculto");
}

function cerrarDetalle() {
    detalle.classList.add("oculto");
}

function actualizarListado() {
    let lista = filtrarRecetas();
    lista = ordenarRecetas(lista);
    pintarRecetas(lista);
}

function restablecerFiltros() {
    buscador.value = "";
    filtroCategoria.value = "";
    filtroDificultad.value = "";
    orden.value = "";
    actualizarListado();
}

buscador.addEventListener("input", actualizarListado);
filtroCategoria.addEventListener("change", actualizarListado);
filtroDificultad.addEventListener("change", actualizarListado);
orden.addEventListener("change", actualizarListado);
botonRestablecer.addEventListener("click", restablecerFiltros);
botonCerrar.addEventListener("click", cerrarDetalle);

detalle.addEventListener("click", (evento) => {
    if (evento.target == detalle) {
        cerrarDetalle();
    }
});

cargarCategorias();
actualizarListado();