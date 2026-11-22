let horaCarga;

let tiempo = document.getElementById("tiempo");

function actualizarTiempo() {
    let ahora = Date.now();

    let milisegundos = ahora - horaCarga;

    let segundos = Math.floor(milisegundos / 1000);

    tiempo.textContent = segundos;
}

function iniciar() {
    horaCarga = Date.now();

    setInterval(actualizarTiempo, 1000);
}

window.addEventListener("load", iniciar); 