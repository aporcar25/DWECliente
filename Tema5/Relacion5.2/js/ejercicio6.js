(function () {
    let visor = document.getElementById("visor");
    let botonAnterior = document.getElementById("anterior");
    let botonSiguiente = document.getElementById("siguiente");

    let imagenes = [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/3840px-Google_%22G%22_logo.svg.png?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
        "https://cdn-icons-png.flaticon.com/512/25/25231.png",
        "https://www.dzoom.org.es/wp-content/uploads/2017/07/seebensee-2384369-810x540.jpg",
        "https://static.vecteezy.com/system/resources/thumbnails/072/454/698/small/beautiful-sunset-over-a-reflective-beach-with-rocky-formations-capturing-the-vibrant-colors-and-tranquil-atmosphere-of-a-serene-coastal-landscape-at-dusk-photo.jpg"
    ];

    let indice = 0;

    function mostrar() {
        visor.src = imagenes[indice];
    }

    botonSiguiente.addEventListener("click", function () {
        indice++;

        if (indice >= imagenes.length) {
            indice = 0;
        }

        mostrar();
    });

    botonAnterior.addEventListener("click", function () {
        indice--;

        if (indice < 0) {
            indice = imagenes.length - 1;
        }

        mostrar();
    });
})();