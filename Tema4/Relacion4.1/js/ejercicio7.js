let ayuda = document.getElementById("ayuda");

function mostrarAyuda(event) {
    ayuda.textContent = event.target.dataset.ayuda;
}

function ocultarAyuda() {
    ayuda.textContent = "";
}

let elementos = document.querySelectorAll("[data-ayuda]");

for (let i = 0; i < elementos.length; i++) {
    elementos[i].addEventListener("focus", mostrarAyuda);
    elementos[i].addEventListener("blur", ocultarAyuda);
}