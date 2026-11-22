const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const apellidos = document.getElementById("apellidos");
const telefono = document.getElementById("telefono");
const email = document.getElementById("email");
const contrasena = document.getElementById("contrasena");
const confirmarContrasena = document.getElementById("confirmarContrasena");
const terminos = document.getElementById("terminos");

// Los sitios donde saldran los mensajes de error
const mensajeNombre = document.getElementById("mensajeNombre");
const mensajeApellidos = document.getElementById("mensajeApellidos");
const mensajeTelefono = document.getElementById("mensajeTelefono");
const mensajeEmail = document.getElementById("mensajeEmail");
const mensajeContrasena = document.getElementById("mensajeContrasena");
const mensajeConfirmar = document.getElementById("mensajeConfirmar");
const mensajeTerminos = document.getElementById("mensajeTerminos");

// expresiones regulares
const expresionNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]{2,}$/;   // solo letras y espacios
const expresionTelefono = /^[6-9][0-9]{8}$/;              // 9 digitos empezando por 6-9
const expresionEmail = /^[\w.-]+@[\w-]+(\.[\w-]+)+$/;     // algo@dominio.algo

// para la contrasena, una por cada requisito
const expresionMinuscula = /[a-z]/;
const expresionMayuscula = /[A-Z]/;
const expresionNumero = /[0-9]/;
const expresionLongitud = /.{8,}/;



function comprobarCampo(input, mensaje, esValido, textoError) {
    if (esValido) {
        input.classList.remove("error");
        mensaje.textContent = "";
        return true;
    } else {
        input.classList.add("error");
        mensaje.textContent = textoError;
        return false;
    }
}


// ---------- UNA FUNCION POR CAMPO ----------

function comprobarNombre() {
    // trim quita los espacios del principio y del final
    return comprobarCampo(nombre, mensajeNombre,
        expresionNombre.test(nombre.value.trim()),
        "Solo letras, minimo 2");
}

function comprobarApellidos() {
    return comprobarCampo(apellidos, mensajeApellidos,
        expresionNombre.test(apellidos.value.trim()),
        "Solo letras, minimo 2");
}

function comprobarTelefono() {
    return comprobarCampo(telefono, mensajeTelefono,
        expresionTelefono.test(telefono.value),
        "Debe tener 9 numeros");
}

function comprobarEmail() {
    return comprobarCampo(email, mensajeEmail,
        expresionEmail.test(email.value),
        "Email no valido");
}

function comprobarContrasena() {
    const texto = contrasena.value;
    const cumpleTodo = expresionMinuscula.test(texto) &&
                       expresionMayuscula.test(texto) &&
                       expresionNumero.test(texto) &&
                       expresionLongitud.test(texto);
    return comprobarCampo(contrasena, mensajeContrasena, cumpleTodo,
        "Minimo 8, con mayuscula, minuscula y numero");
}

function comprobarConfirmar() {
    // tiene que ser igual a la primera y no estar vacia
    const coinciden = confirmarContrasena.value !== "" &&
                      confirmarContrasena.value == contrasena.value;
    return comprobarCampo(confirmarContrasena, mensajeConfirmar, coinciden,
        "No coinciden");
}

function comprobarTerminos() {
    return comprobarCampo(terminos, mensajeTerminos, terminos.checked,
        "Tienes que aceptar los terminos");
}



nombre.onblur = comprobarNombre;
apellidos.onblur = comprobarApellidos;
telefono.onblur = comprobarTelefono;
email.onblur = comprobarEmail;

contrasena.onblur = function () {
    comprobarContrasena();
    if (confirmarContrasena.value !== "") {
        comprobarConfirmar();
    }
};

confirmarContrasena.onblur = comprobarConfirmar;
terminos.onchange = comprobarTerminos;

formulario.onsubmit = function (evento) {
    evento.preventDefault();

    const nombreCorrecto = comprobarNombre();
    const apellidosCorrectos = comprobarApellidos();
    const telefonoCorrecto = comprobarTelefono();
    const emailCorrecto = comprobarEmail();
    const contrasenaCorrecta = comprobarContrasena();
    const confirmarCorrecto = comprobarConfirmar();
    const terminosCorrectos = comprobarTerminos();

    if (nombreCorrecto && apellidosCorrectos && telefonoCorrecto &&
        emailCorrecto && contrasenaCorrecta && confirmarCorrecto &&
        terminosCorrectos) {
        alert("Registro correcto");
    }
};