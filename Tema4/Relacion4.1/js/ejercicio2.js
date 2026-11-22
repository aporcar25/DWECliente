let posicion = document.getElementById("posicion");

function mostrarPosicion(event) {
    let x = event.clientX;
    let y = event.clientY;

    posicion.textContent = "X: " + x + " , Y: " + y;
}

document.addEventListener("mousemove", mostrarPosicion);