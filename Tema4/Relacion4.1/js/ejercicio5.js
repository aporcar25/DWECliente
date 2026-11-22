const FILAS = 100;
const COLUMNAS = 100;

let contenedor = document.getElementById("contenedor");
let botonBorrar = document.getElementById("botonBorrar");

function crearCanvas() {
    let tabla = document.createElement("table");

    for (let i = 0; i < FILAS; i++) {
        let fila = document.createElement("tr");

        for (let j = 0; j < COLUMNAS; j++) {
            let celda = document.createElement("td");
            fila.appendChild(celda);
        }

        tabla.appendChild(fila);
    }

    contenedor.appendChild(tabla);
    tabla.addEventListener("mousemove", pintar);
}

function pintar(event) {
    let celda = event.target;
    if (celda.tagName !== "TD") {
        return;
    }

    if (event.buttons === 1) {
        celda.style.backgroundColor = "";
    } else if (event.ctrlKey) {
        celda.style.backgroundColor = "red";
    } else if (event.shiftKey) {
        celda.style.backgroundColor = "blue";
    }
}

function borrarTodo() {
    let celdas = document.querySelectorAll("td");

    for (let i = 0; i < celdas.length; i++) {
        celdas[i].style.backgroundColor = "";
    }
}

window.addEventListener("load", crearCanvas);
botonBorrar.addEventListener("click", borrarTodo);