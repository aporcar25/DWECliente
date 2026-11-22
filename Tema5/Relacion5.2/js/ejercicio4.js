(function () {
    let lista = document.getElementById("lista");
    let boton = document.getElementById("boton");

    let contador = lista.querySelectorAll("li").length;

    boton.addEventListener("click", function () {
        contador ++;
        let nuevo = document.createElement("li");
        nuevo.textContent = "Elemento " + contador;
        lista.appendChild(nuevo);
    });
})();