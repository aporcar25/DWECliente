(function () {
    let articulo = document.getElementById("articulo");
    let resto = document.getElementById("resto");

    resto.style.display = "none";

    let enlace = document.createElement("a");
    enlace.href = "#";
    enlace.textContent = "Ver Articulo Completo";

    articulo.appendChild(enlace);

    enlace.addEventListener("click", function (event) {
        event.preventDefault();
        resto.style.display = "inline";
        enlace.style.display = "none";
    });
})();