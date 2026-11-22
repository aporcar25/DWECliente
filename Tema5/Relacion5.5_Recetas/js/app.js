import db from '../data/recetas_daw.json' with { type: 'json' };

let recetas = db.recetas;

let buscador = document.getElementById("buscador");
let botonBuscar = document.getElementById("botonBuscar");
let contenedor = document.getElementById("contenedor");


function generarTarjetas(lista) {

    lista.forEach((receta) => {
        let tarjeta = document.createElement("div");
        tarjeta.innerHTML = `
            <h2>${receta.nombre}</h2> <br>
            <p>${receta.descripcion}</p>
        `;

        contenedor.appendChild(tarjeta);
    });
}

function buscarReceta () {
    let texto = buscador.value.toLowerCase();
    let resultado = recetas.filter((r) => r.nombre.toLowerCase().includes(texto));

    generarTarjetas(resultado);
}

botonBuscar.addEventListener("click", buscarReceta);

generarTarjetas(recetas);
