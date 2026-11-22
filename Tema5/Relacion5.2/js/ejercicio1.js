(function () {
    let enlaces = document.querySelectorAll("a");
    let parrafos = document.querySelectorAll("p");

    // 1) Número de enlaces de la página 
    let totalEnlaces = enlaces.length;

    // 2) Dirección a la que enlaza el penúltimo enlace 
    let penultimo = enlaces[enlaces.length - 2].href;

    // 3) Numero de enlaces que enlazan a google
    let contadorGoogle = document.querySelectorAll('a[href*="google"]').length;

    // 4) Número de enlaces del tercer párrafo
    let enlacesTercero = parrafos[2].querySelectorAll("a").length;

    let resultados = document.createElement("div");

    function añadirLinea(texto) {
        let linea = document.createElement("p");
        linea.textContent = texto;
        resultados.appendChild(linea);
    }

    añadirLinea("Número de enlaces: " + totalEnlaces);
    añadirLinea("El penúltimo enlace va a: " + penultimo);
    añadirLinea("Enlaces que van a google: " + contadorGoogle);
    añadirLinea("Enlaces del tercer párrafo: " + enlacesTercero);

    document.body.appendChild(resultados);
})();



