let colores = [
    { hex: "#FF0000", nombre: "rojo",     letra: "white" },
    { hex: "#00FF00", nombre: "verde",    letra: "black" },
    { hex: "#0000FF", nombre: "azul",     letra: "white" },
    { hex: "#FFFF00", nombre: "amarillo", letra: "black" },
    { hex: "#FFA500", nombre: "naranja",  letra: "black" },
    { hex: "#800080", nombre: "morado",   letra: "white" },
    { hex: "#FFC0CB", nombre: "rosa",     letra: "black" },
    { hex: "#A52A2A", nombre: "marrón",   letra: "white" },
    { hex: "#000000", nombre: "negro",    letra: "white" },
    { hex: "#FFFFFF", nombre: "blanco",   letra: "black" },
    { hex: "#808080", nombre: "gris",     letra: "white" },
    { hex: "#00FFFF", nombre: "cian",     letra: "black" }
];

let titulo = document.getElementById("titulo");
let tabla = document.getElementById("tablaColores");

function crearTabla() {
    let fila;

    for (let i = 0; i < colores.length; i++) {
        if (i % 4 == 0) {
            fila = document.createElement("tr");
            tabla.appendChild(fila);
        }

        let celda = document.createElement("td");

        celda.textContent = colores[i].hex;

        celda.dataset.hex = colores[i].hex;
        celda.dataset.nombre = colores[i].nombre;
        celda.dataset.letra = colores[i].letra;

        celda.addEventListener("mouseover", mostrarColor);
        celda.addEventListener("mouseout", mostrarNombre);

        fila.appendChild(celda);
    }
}

function mostrarColor(evento) {
    let celda = evento.currentTarget;

    celda.style.backgroundColor = celda.dataset.hex;
    celda.style.color = celda.dataset.letra;

    celda.textContent = celda.dataset.hex;
}

function mostrarNombre(evento) {
    let celda = evento.currentTarget;

    celda.textContent = celda.dataset.nombre;
}

function cambiarTitulo() {
    titulo.src = "https://placehold.co/400x100/dc2626/ffffff?text=Colores";
}

function restaurarTitulo() {
    titulo.src = "https://placehold.co/400x100/2563eb/ffffff?text=Colores";
}

titulo.addEventListener("mouseover", cambiarTitulo);
titulo.addEventListener("mouseout", restaurarTitulo);

crearTabla();