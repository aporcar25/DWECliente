const TAMANO = 4;

const tablero = document.getElementById("tablero");
const mensaje = document.getElementById("mensaje");
const botonNuevaPartida = document.getElementById("botonNuevaPartida");

let casillas = [];
let juegoTerminado = false;

 
function sonAdyacentes(posicionA, posicionB) {
    const filaA = Math.floor(posicionA / TAMANO);
    const columnaA = posicionA % TAMANO;
    const filaB = Math.floor(posicionB / TAMANO);
    const columnaB = posicionB % TAMANO;

    const distancia = Math.abs(filaA - filaB) + Math.abs(columnaA - columnaB);

    return distancia == 1;
}

function intercambiar(posicionA, posicionB) {
    const temporal = casillas[posicionA];
    casillas[posicionA] = casillas[posicionB];
    casillas[posicionB] = temporal;
}

function crearTableroResuelto() {
    casillas = []; 
    for (let i = 1; i <= 15; i++) {
        casillas.push(i);
    }
    casillas.push(0);
}

function mezclar() {
    for (let i = 0; i < 200; i++) {
        const posicionHueco = casillas.indexOf(0);

        // Busco las posiciones que están pegadas al hueco
        const vecinos = [];
        for (let j = 0; j < casillas.length; j++) {
            if (sonAdyacentes(posicionHueco, j)) {
                vecinos.push(j);
            }
        }

        // Elijo un vecino al azar
        const elegido = vecinos[Math.floor(Math.random() * vecinos.length)];

        intercambiar(posicionHueco, elegido);
    }
}

// Está resuelto si las posiciones 0 a 14 tienen 1 a 15 y el hueco está al final
function estaResuelto() {
    for (let i = 0; i < 15; i++) {
        if (casillas[i] !== i + 1) {
            return false;
        }
    }
    return casillas[15] == 0;
}



function dibujarTablero() {
    tablero.innerHTML = "";

    for (let i = 0; i < casillas.length; i++) {
        const casilla = document.createElement("div");
        casilla.classList.add("casilla");

        if (casillas[i] == 0) {
            casilla.classList.add("hueco");
        } else {
            casilla.textContent = casillas[i];
        }

        casilla.addEventListener("click", function () {
            moverFicha(i);
        });

        tablero.appendChild(casilla);
    }
}



function moverFicha(posicionClickada) {
    if (juegoTerminado) {
        return;
    }

    const posicionHueco = casillas.indexOf(0);

    // Solo se mueve si la ficha está pegada al hueco
    if (sonAdyacentes(posicionClickada, posicionHueco)) {
        intercambiar(posicionClickada, posicionHueco);
        dibujarTablero();

        if (estaResuelto()) {
            juegoTerminado = true;
            mensaje.textContent = "¡Has resuelto el puzle!";
        }
    }
}



function iniciarPartida() {
    juegoTerminado = false;
    mensaje.textContent = "";
    crearTableroResuelto();

    do {
        mezclar();
    } while (estaResuelto());

    dibujarTablero();
}

botonNuevaPartida.addEventListener("click", iniciarPartida);

iniciarPartida();