const enlaceNormal = document.getElementById("enlaceNormal");
const enlaceMinimalista = document.getElementById("enlaceMinimalista");

let hojaActual = null;


function cargarHoja(fichero) {

    if (hojaActual == null) {
        hojaActual = document.createElement("link");
        hojaActual.rel = "stylesheet";

        document.head.appendChild(hojaActual);
    }

    hojaActual.href = fichero;
}


function temaNormal() {
    cargarHoja("css/normal.css");
}

function temaMinimalista() {
    cargarHoja("css/minimalista.css");
}


enlaceNormal.onclick = function () {
    temaNormal();
};

enlaceMinimalista.onclick = function () {
    temaMinimalista();
};

temaNormal();