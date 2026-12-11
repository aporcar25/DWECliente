function CrearCookie(identificador, valor, fechaExpiracion) {
    let cookie = identificador + "=" + encodeURIComponent(valor);

    if (fechaExpiracion != null) {
        cookie += "; expires=" + fechaExpiracion.toUTCString();
    }

    document.cookie = cookie + "; path=/";
}

function LeerCookie(identificador) {
    let cookies = document.cookie.split("; ");

    for (let i = 0; i < cookies.length; i++) {
        let partes = cookies[i].split("=");
        if (partes[0] == identificador) {
            return decodeURIComponent(partes[1]);
        }
    }
    return null;
}

function BorrarCookie(identificador) {
    if (identificador == undefined) {
        let cookies = document.cookie.split("; ");
        for (let i = 0; i < cookies.length; i++) {
            let nombre = cookies[i].split("=")[0];
            document.cookie = nombre + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
        }
    } else {
        document.cookie = identificador + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    }
}