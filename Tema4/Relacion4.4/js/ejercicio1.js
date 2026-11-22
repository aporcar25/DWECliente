// Devuelve true si el texto tiene al menos una mayúscula
function validarMayuscula(texto) {
    for (let i = 0; i < texto.length; i++) {
        const letra = texto[i];

        if (letra !== letra.toLowerCase()) {
            return true;
        }
    }
    return false;
}


// Devuelve true si el texto tiene al menos 8 caracteres
function validarLongitud(texto) {
    return texto.length >= 8;
}


// Devuelve true si el texto tiene al menos un dígito
function validarNumero(texto) {
    const digitos = "0123456789";

    for (let i = 0; i < texto.length; i++) {
        if (digitos.includes(texto[i])) {
            return true;
        }
    }
    return false;
}


const entrada = document.getElementById("entrada");
const botonProbar = document.getElementById("botonProbar");
const resultados = document.getElementById("resultados");

function mostrarResultado(descripcion, cumple) {
    const linea = document.createElement("li");
    linea.textContent = descripcion + ": " + (cumple ? "SÍ" : "NO");

    resultados.appendChild(linea);
}

botonProbar.onclick = function () {
    resultados.innerHTML = "";

    const valor = entrada.value;

    mostrarResultado("Tiene alguna mayúscula", validarMayuscula(valor));
    mostrarResultado("Tiene 8 caracteres o más", validarLongitud(valor));
    mostrarResultado("Tiene algún número", validarNumero(valor));
};