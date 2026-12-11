function mostrarCookies(mensaje) {
    document.getElementById("resultado").textContent = mensaje + " | Cookies actuales: " + decodeURIComponent(document.cookie);
}

document.getElementById("btnCrear").onclick = function () {
    let identificador = document.getElementById("identificador").value;
    let valor = document.getElementById("valor").value;
    let minutos = document.getElementById("minutos").value;

    if (identificador == "") {
        alert("Pon un identificador");
        return;
    }

    let fecha = null;
    if (minutos != "") {
        fecha = new Date();
        fecha.setTime(fecha.getTime() + minutos * 60 * 1000);
    }

    CrearCookie(identificador, valor, fecha);
    mostrarCookies("Cookie creada");
};

document.getElementById("btnLeer").onclick = function () {
    let identificador = document.getElementById("identificador").value;
    let valor = LeerCookie(identificador);

    if (valor == null) {
        mostrarCookies("La cookie " + identificador + " no existe");
    } else {
        mostrarCookies("Valor de " + identificador + ": " + valor);
    }
};

document.getElementById("btnBorrar").onclick = function () {
    let identificador = document.getElementById("identificador").value;
    BorrarCookie(identificador);
    mostrarCookies("Cookie " + identificador + " borrada");
};

document.getElementById("btnBorrarTodas").onclick = function () {
    BorrarCookie();
    mostrarCookies("Todas las cookies borradas");
};

mostrarCookies("Página cargada");