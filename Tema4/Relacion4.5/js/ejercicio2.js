function leerCookie(nombreCookie) {
    let cookies = document.cookie.split("; ");

    for (let i = 0; i < cookies.length; i++) {
        let partes = cookies[i].split("=");
        if (partes[0] == nombreCookie) {
            return decodeURIComponent(partes[1]);
        }
    }
    return null;
}

function aplicarEstilos(fondo, colorParrafo, tamano) {
    document.body.style.backgroundColor = fondo;

    let parrafos = document.getElementsByTagName("p");
    for (let i = 0; i < parrafos.length; i++) {
        parrafos[i].style.color = colorParrafo;
        parrafos[i].style.fontSize = tamano;
    }
}

let nombre = leerCookie("nombre");

if (nombre == null) {
    nombre = prompt("¿Cómo te llamas?");

    if (nombre != null && nombre != "") {
        let fecha = new Date();
        fecha.setTime(fecha.getTime() + 5 * 60 * 1000);
        document.cookie = "nombre=" + encodeURIComponent(nombre) + "; expires=" + fecha.toUTCString() + "; path=/";
    }
}

if (nombre != null && nombre != "") {
    document.getElementById("saludo").textContent = "Hola " + nombre;
} else {
    document.getElementById("saludo").textContent = "No has puesto ningún nombre";
}

let config = leerCookie("config");

if (config != null) {
    let datos = config.split("|");
    aplicarEstilos(datos[0], datos[1], datos[2]);

    document.getElementById("colorFondo").value = datos[0];
    document.getElementById("colorParrafo").value = datos[1];
    document.getElementById("tamano").value = datos[2];
}

document.getElementById("btnGuardar").onclick = function () {
    let fondo = document.getElementById("colorFondo").value;
    let colorParrafo = document.getElementById("colorParrafo").value;
    let tamano = document.getElementById("tamano").value;

    let fecha = new Date();
    fecha.setTime(fecha.getTime() + 30 * 24 * 60 * 60 * 1000);

    let valor = fondo + "|" + colorParrafo + "|" + tamano;
    document.cookie = "config=" + encodeURIComponent(valor) + "; expires=" + fecha.toUTCString() + "; path=/";

    aplicarEstilos(fondo, colorParrafo, tamano);
};

document.getElementById("cerrar").onclick = function () {
    document.cookie = "nombre=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    document.cookie = "config=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    location.reload();
};