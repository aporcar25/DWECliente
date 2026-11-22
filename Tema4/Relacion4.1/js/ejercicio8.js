let campo = document.getElementById("texto");

function cambiarAmpersand() {
    let contenido = campo.value;

    let nuevo = contenido.replace(/&/g, "and");

    campo.value = nuevo;
}

campo.addEventListener("blur", cambiarAmpersand);