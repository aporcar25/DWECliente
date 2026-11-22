const divContador = document.getElementById("contador");
const botonSumar = document.getElementById("botonSumar");

let numero = 0;

function sumarUno() {
    numero = numero + 1;
    divContador.textContent = numero;
}


botonSumar.addEventListener("click", sumarUno);