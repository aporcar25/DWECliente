let categorias = [
    ["granada", "madrid", "sevilla", "barcelona", "valencia", "bilbao"],
    ["perro", "elefante", "jirafa", "tortuga", "caballo", "delfin"],
    ["manzana", "platano", "naranja", "fresa", "sandia", "melocoton"]
];

let nombresCategorias = ["Ciudades", "Animales", "Frutas"];

let pistas = [
    ["Tiene la Alhambra", "Es la capital de España", "Tiene la Giralda", "Tiene la Sagrada Familia", "Famosa por la paella", "Tiene el museo Guggenheim"],
    ["El mejor amigo del hombre", "Tiene trompa", "Tiene el cuello muy largo", "Lleva la casa a cuestas", "Se puede montar en él", "Vive en el mar y es muy listo"],
    ["Se la comió Blancanieves", "Es amarilla y de Canarias", "Es redonda y tiene su propio color", "Es roja y tiene pepitas por fuera", "Es verde por fuera y roja por dentro", "Parecido al albaricoque pero más grande"]
];

let palabra = "";
let letrasAcertadas = [];
let vidas = 10;
let categoria = 0;
let posicion = 0;

function empezar() {
    categoria = Math.floor(Math.random() * categorias.length);
    posicion = Math.floor(Math.random() * categorias[categoria].length);
    palabra = categorias[categoria][posicion];

    letrasAcertadas = [];
    vidas = 10;

    document.getElementById("categoria").textContent = "La categoría es " + nombresCategorias[categoria];
    document.getElementById("mensaje").textContent = "";
    document.getElementById("pista").textContent = "";

    crearBotones();
    mostrarPalabra();
    mostrarVidas();
}

function crearBotones() {
    let abecedario = "abcdefghijklmnñopqrstuvwxyz";
    let contenedor = document.getElementById("letras");
    contenedor.innerHTML = "";

    for (let i = 0; i < abecedario.length; i++) {
        let boton = document.createElement("button");
        boton.textContent = abecedario[i];
        boton.onclick = function () {
            pulsarLetra(this);
        };
        contenedor.appendChild(boton);
    }
}

function pulsarLetra(boton) {
    let letra = boton.textContent;
    boton.disabled = true;

    if (palabra.includes(letra)) {
        letrasAcertadas.push(letra);
        boton.classList.add("acierto");
    } else {
        vidas--;
        boton.classList.add("fallo");
    }

    mostrarPalabra();
    mostrarVidas();
    comprobarFin();
}

function mostrarPalabra() {
    let texto = "";

    for (let i = 0; i < palabra.length; i++) {
        if (letrasAcertadas.includes(palabra[i])) {
            texto += palabra[i] + " ";
        } else {
            texto += "_ ";
        }
    }

    document.getElementById("palabra").textContent = texto;
}

function mostrarVidas() {
    if (vidas == 1) {
        document.getElementById("vidas").textContent = "Te queda 1 vida";
    } else {
        document.getElementById("vidas").textContent = "Te quedan " + vidas + " vidas";
    }
}

function comprobarFin() {
    let completa = true;

    for (let i = 0; i < palabra.length; i++) {
        if (!letrasAcertadas.includes(palabra[i])) {
            completa = false;
        }
    }

    if (completa) {
        document.getElementById("mensaje").textContent = "¡Has ganado!";
        desactivarBotones();
    } else if (vidas == 0) {
        document.getElementById("mensaje").textContent = "Has perdido, la palabra era " + palabra;
        desactivarBotones();
    }
}

function desactivarBotones() {
    let botones = document.querySelectorAll("#letras button");
    for (let i = 0; i < botones.length; i++) {
        botones[i].disabled = true;
    }
}

document.getElementById("btnPista").onclick = function () {
    document.getElementById("pista").textContent = "Pista: " + pistas[categoria][posicion];
};

document.getElementById("btnReiniciar").onclick = function () {
    empezar();
};

empezar();