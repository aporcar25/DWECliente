const cabecera = document.getElementById("cabecera");
const colorMostrado = document.getElementById("colorMostrado");
const mensaje = document.getElementById("mensaje");
const botonNuevos = document.getElementById("botonNuevos");
const botonFacil = document.getElementById("botonFacil");
const botonDificil = document.getElementById("botonDificil");

const cuadrados = document.querySelectorAll(".cuadrado");

const COLOR_FONDO = "#232323";

let numeroCuadrados = 6;
let colores = [];  
let colorCorrecto = "";
let partidaTerminada = false;


// ---------- GENERAR COLORES ALEATORIOS ----------

function numeroAleatorio() {
    return Math.floor(Math.random() * 256);
}

// Devuelve un color en texto
function generarColor() {
    const rojo = numeroAleatorio();
    const verde = numeroAleatorio();
    const azul = numeroAleatorio();
    return "rgb(" + rojo + ", " + verde + ", " + azul + ")";
}

// Devuelve un array con tantos colores como le pida
function generarColores(cantidad) {
    const lista = [];
    for (let i = 0; i < cantidad; i++) {
        lista.push(generarColor());
    }
    return lista;
}

// Elige uno de los colores al azar como el correcto
function elegirColorCorrecto() {
    const posicion = Math.floor(Math.random() * colores.length);
    return colores[posicion];
}


// ---------- EMPEZAR UNA PARTIDA ----------

function nuevaPartida() {
    partidaTerminada = false;
    colores = generarColores(numeroCuadrados);
    colorCorrecto = elegirColorCorrecto();

    colorMostrado.textContent = colorCorrecto.toUpperCase();

    cabecera.style.backgroundColor = "";
    mensaje.textContent = "";
    botonNuevos.textContent = "Nuevos colores";

    // Recorro los 6 cuadrados
    for (let i = 0; i < cuadrados.length; i++) {
        if (i < colores.length) {
            // Este cuadrado se usa: lo muestro y le pongo su color
            cuadrados[i].style.display = "block";
            cuadrados[i].style.backgroundColor = colores[i];
        } else {
            // En modo fácil sobran 3 cuadrados, los oculto del todo
            cuadrados[i].style.display = "none";
        }
    }
}


// ---------- COMPROBAR SI SE ACIERTA ----------

// Pinta todos los cuadrados con un color al ganar
function pintarTodos(color) {
    for (let i = 0; i < colores.length; i++) {
        cuadrados[i].style.backgroundColor = color;
    }
}

// Se ejecuta al pulsar un cuadrado
function comprobar(posicion) {
    if (partidaTerminada) {
        return;
    }

    if (colores[posicion] === colorCorrecto) {
        // ACIERTO
        mensaje.textContent = "¡Correcto!";
        pintarTodos(colorCorrecto);
        cabecera.style.backgroundColor = colorCorrecto;
        botonNuevos.textContent = "¿Jugar otra vez?";
        partidaTerminada = true;
    } else {
        // FALLO
        cuadrados[posicion].style.backgroundColor = COLOR_FONDO;
        mensaje.textContent = "Inténtalo otra vez";
    }
}


// ---------- MODOS FÁCIL Y DIFÍCIL ----------

function modoFacil() {
    numeroCuadrados = 3;
    botonFacil.classList.add("seleccionado");
    botonDificil.classList.remove("seleccionado");
    nuevaPartida();
}

function modoDificil() {
    numeroCuadrados = 6;
    botonDificil.classList.add("seleccionado");
    botonFacil.classList.remove("seleccionado");
    nuevaPartida();
}



for (let i = 0; i < cuadrados.length; i++) {
    cuadrados[i].onclick = function () {
        comprobar(i);
    };
}

botonNuevos.onclick = nuevaPartida;
botonFacil.onclick = modoFacil;
botonDificil.onclick = modoDificil;

nuevaPartida();