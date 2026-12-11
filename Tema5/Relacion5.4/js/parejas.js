let simbolos = ["🍎", "🍌", "🍇", "🍓", "🍒"];
let cartas = [];

let primeraCarta = null;
let segundaCarta = null;
let bloqueado = false;

let parejasEncontradas = 0;
let intentos = 0;
let segundos = 0;
let intervalo = null;

function empezar() {
    cartas = simbolos.concat(simbolos);
    barajar(cartas);

    primeraCarta = null;
    segundaCarta = null;
    bloqueado = false;
    parejasEncontradas = 0;
    intentos = 0;
    segundos = 0;

    clearInterval(intervalo);
    intervalo = null;

    mostrarTiempo();
    mostrarIntentos();
    document.getElementById("mensaje").textContent = "PULSA CUALQUIER CARTA PARA EMPEZAR";

    let tablero = document.getElementById("tablero");
    tablero.innerHTML = "";

    for (let i = 0; i < cartas.length; i++) {
        let carta = document.createElement("div");
        carta.className = "carta";
        carta.dataset.simbolo = cartas[i];
        carta.onclick = function () {
            voltear(this);
        };
        tablero.appendChild(carta);
    }
}

function barajar(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let aux = array[i];
        array[i] = array[j];
        array[j] = aux;
    }
}

function voltear(carta) {
    if (bloqueado == true) {
        return;
    }
    if (carta == primeraCarta) {
        return;
    }
    if (carta.classList.contains("encontrada")) {
        return;
    }

    if (intervalo == null) {
        intervalo = setInterval(contarTiempo, 1000);
        document.getElementById("mensaje").textContent = "ENCUENTRA TODAS LAS PAREJAS";
    }

    carta.textContent = carta.dataset.simbolo;
    carta.classList.add("volteada");

    if (primeraCarta == null) {
        primeraCarta = carta;
        return;
    }

    segundaCarta = carta;
    intentos++;
    mostrarIntentos();

    if (primeraCarta.dataset.simbolo == segundaCarta.dataset.simbolo) {
        primeraCarta.classList.add("encontrada");
        segundaCarta.classList.add("encontrada");
        primeraCarta = null;
        segundaCarta = null;
        parejasEncontradas++;

        if (parejasEncontradas == simbolos.length) {
            clearInterval(intervalo);
            document.getElementById("mensaje").textContent = "¡HAS GANADO EN " + segundos + " SEGUNDOS Y " + intentos + " INTENTOS!";
        }
    } else {
        bloqueado = true;

        setTimeout(function () {
            primeraCarta.textContent = "";
            segundaCarta.textContent = "";
            primeraCarta.classList.remove("volteada");
            segundaCarta.classList.remove("volteada");
            primeraCarta = null;
            segundaCarta = null;
            bloqueado = false;
        }, 1000);
    }
}

function contarTiempo() {
    segundos++;
    mostrarTiempo();
}

function mostrarTiempo() {
    let minutos = Math.floor(segundos / 60);
    let seg = segundos % 60;

    if (minutos < 10) {
        minutos = "0" + minutos;
    }
    if (seg < 10) {
        seg = "0" + seg;
    }

    document.getElementById("tiempo").textContent = minutos + ":" + seg;
}

function mostrarIntentos() {
    document.getElementById("intentos").textContent = "Intentos: " + intentos;
}

document.getElementById("btnReiniciar").onclick = function () {
    empezar();
};

empezar();