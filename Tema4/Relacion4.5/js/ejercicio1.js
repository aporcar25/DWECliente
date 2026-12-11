function leerNombre() {
    let cookies = document.cookie.split("; ");

    for (let i = 0; i < cookies.length; i++) {
        let partes = cookies[i].split("=");
        if (partes[0] == "nombre") {
            return decodeURIComponent(partes[1]);
        }
    }
    return null;
}

let nombre = leerNombre();

if (nombre == null) {
    nombre = prompt("¿Cómo te llamas?");

    if (nombre != null && nombre != "") {
        let fecha = new Date();
        fecha.setTime(fecha.getTime() + 5 * 60 * 1000);
        document.cookie = "nombre=" + encodeURIComponent(nombre) + "; expires=" + fecha.toUTCString() + "; path=/";
    }
}

if (nombre != null && nombre != "") {
    document.getElementById("saludo").textContent = "Hola " + nombre + ", bienvenido a la página";
} else {
    document.getElementById("saludo").textContent = "No has puesto ningún nombre";
}

document.getElementById("cerrar").onclick = function () {
    document.cookie = "nombre=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    location.reload();
};