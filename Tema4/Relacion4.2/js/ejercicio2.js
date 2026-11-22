const texto = document.getElementById("texto");

const botonAumentar = document.getElementById("botonAumentar");
const botonDisminuir = document.getElementById("botonDisminuir");
const botonRestablecer = document.getElementById("botonRestablecer");
const botonIzquierda = document.getElementById("botonIzquierda");
const botonJustificado = document.getElementById("botonJustificado");

const TAMANO_DEFECTO = 16;
const PASO = 2;
const TAMANO_MINIMO = 8;
const TAMANO_MAXIMO = 40;

let tamanoActual = TAMANO_DEFECTO;

function aplicarTamano () {
    texto.style.fontSize = tamanoActual + "px";
}

function aumentarFuente() {
    if (tamanoActual < TAMANO_MAXIMO) {
        tamanoActual = tamanoActual + PASO;
        aplicarTamano();
    }
}

function disminuirFuente() {
    if (tamanoActual > TAMANO_MINIMO) {
        tamanoActual = tamanoActual - PASO;
        aplicarTamano();
    }
}

function restablecerFuente() {
    tamanoActual = TAMANO_DEFECTO;
    aplicarTamano();
}

function alinearIzquierda() {
    texto.style.textAlign = "left";
}

function alinearJustificado() {
    texto.style.textAlign = "justify";
}

botonAumentar.onclick = aumentarFuente;
botonDisminuir.onclick = disminuirFuente;
botonRestablecer.onclick = restablecerFuente;
botonIzquierda.onclick = alinearIzquierda;
botonJustificado.onclick = alinearJustificado;