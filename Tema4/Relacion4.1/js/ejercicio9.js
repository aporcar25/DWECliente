let imagen = document.getElementById("imagen");

let arrastrando = false;

let ratonInicialX = 0;
let ratonInicialY = 0;

let imagenInicialX = 0;
let imagenInicialY = 0;

function empezarArrastre(event) {
    event.preventDefault();

    arrastrando = true;

    ratonInicialX = event.clientX;
    ratonInicialY = event.clientY;

    imagenInicialX = imagen.offsetLeft;
    imagenInicialY = imagen.offsetTop;
}

function mover(event) {
    if (!arrastrando) {
        return;
    }

    let movidoX = event.clientX - ratonInicialX;
    let movidoY = event.clientY - ratonInicialY;

    imagen.style.left = (imagenInicialX + movidoX) + "px";
    imagen.style.top = (imagenInicialY + movidoY) + "px";
}

function soltar() {
    arrastrando = false;
}

imagen.addEventListener("mousedown", empezarArrastre);

document.addEventListener("mousemove", mover);
document.addEventListener("mouseup", soltar);