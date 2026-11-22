let imagenes = document.querySelectorAll(".arrastrable");

let imagenActual = null;

let ratonInicialX = 0;
let ratonInicialY = 0;
let imagenInicialX = 0;
let imagenInicialY = 0;

let capaMasAlta = 1;

function empezarArrastre(event) {
    event.preventDefault();

    imagenActual = event.currentTarget;

    ratonInicialX = event.clientX;
    ratonInicialY = event.clientY;
    imagenInicialX = imagenActual.offsetLeft;
    imagenInicialY = imagenActual.offsetTop;

    capaMasAlta++;
    imagenActual.style.zIndex = capaMasAlta;
}

function mover(event) {
    if (imagenActual == null) {
        return;
    }

    let movidoX = event.clientX - ratonInicialX;
    let movidoY = event.clientY - ratonInicialY;

    imagenActual.style.left = (imagenInicialX + movidoX) + "px";
    imagenActual.style.top = (imagenInicialY + movidoY) + "px";
}

function soltar() {
    imagenActual = null;
}

for (let i = 0; i < imagenes.length; i++) {
    imagenes[i].addEventListener("mousedown", empezarArrastre);
}

document.addEventListener("mousemove", mover);
document.addEventListener("mouseup", soltar);