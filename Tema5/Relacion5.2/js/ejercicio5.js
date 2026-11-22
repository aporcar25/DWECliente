(function () {
    let zonaFicheros = document.getElementById("ficheros");
    let botonAdjuntar = document.getElementById("adjuntar");

    botonAdjuntar.addEventListener("click", function() {
        let caja = document.createElement("div");
        let input = document.createElement("input");
        input.setAttribute("type", "file");
        input.setAttribute("name", "fichero[]");
        caja.appendChild(input);
        zonaFicheros.appendChild(caja);
    });
})();