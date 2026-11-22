const formulario = document.getElementById("formulario");
const usuario = document.getElementById("usuario");
const minuscula = document.getElementById("minuscula");
const mayuscula = document.getElementById("mayuscula");
const longitud = document.getElementById("longitud");
const botonEnviar = document.getElementById("botonEnviar");

// Expresiones regulares
const regMinus = /[a-z]/;    // alguna letra de la a a la z
const regMayus = /[A-Z]/;    // alguna letra de la A a la Z
const regLong = /.{6,}/;     // 6 caracteres o mas

function marcar(elemento, cumple) {
    if (cumple) {
        elemento.classList.add("ok");
    } else {
        elemento.classList.remove("ok");
    }
}

function comprobar() {
    const texto = usuario.value;

    const hayMinus = regMinus.test(texto);
    const hayMayus = regMayus.test(texto);
    const hayLong = regLong.test(texto);

    marcar(minuscula, hayMinus);
    marcar(mayuscula, hayMayus);
    marcar(longitud, hayLong);

    const todoOk = hayMinus && hayMayus && hayLong;
    botonEnviar.disabled = !todoOk;
}

usuario.oninput = comprobar;

formulario.onsubmit = function (event) {
    event.preventDefault();
    alert("Usuario valido: " + usuario.value);
};

comprobar();