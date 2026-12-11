let miLista = new BookList();

miLista.add(new Book("El Hobbit", "Fantasía", "J.R.R. Tolkien"));
miLista.add(new Book("It", "Terror", "Stephen King"));
miLista.add(new Book("1984", "Distopía", "George Orwell"));

mostrarLista();

document.getElementById("btnAnadir").onclick = function () {
    let titulo = document.getElementById("titulo").value;
    let autor = document.getElementById("autor").value;
    let genero = document.getElementById("genero").value;

    if (titulo == "" || autor == "" || genero == "") {
        alert("Tienes que rellenar todos los campos");
        return;
    }

    miLista.add(new Book(titulo, genero, autor));

    document.getElementById("titulo").value = "";
    document.getElementById("autor").value = "";
    document.getElementById("genero").value = "";

    mostrarLista();
};

document.getElementById("btnTerminar").onclick = function () {
    if (miLista.finishCurrentBook() == false) {
        alert("No estás leyendo ningún libro");
    }
    mostrarLista();
};

function borrar(posicion) {
    miLista.eliminarLibro(posicion);
    mostrarLista();
}

function mostrarLista() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    for (let i = 0; i < miLista.libros.length; i++) {
        let libro = miLista.libros[i];
        let estado = "Not Read";
        let clase = "";

        if (libro.read == true) {
            estado = "Read on " + libro.getFechaLectura();
        } else if (libro == miLista.libroActual) {
            estado = "Reading now";
            clase = "leyendo";
        }

        lista.innerHTML += `
            <li class="${clase}">
                <div>
                    <p class="titulo">${libro.title}</p>
                    <p class="autor">${libro.author} - ${libro.genre}</p>
                </div>
                <span class="estado">${estado}</span>
                <button class="borrar" onclick="borrar(${i})">X</button>
            </li>`;
    }

    document.getElementById("contador").innerHTML = "Books Read: " + miLista.librosLeidos + " of " + miLista.libros.length;

    if (miLista.libroActual != null) {
        document.getElementById("actual").innerHTML = miLista.libroActual.title;
    } else {
        document.getElementById("actual").innerHTML = "-";
    }

    if (miLista.siguienteLibro != null) {
        document.getElementById("siguiente").innerHTML = miLista.siguienteLibro.title;
    } else {
        document.getElementById("siguiente").innerHTML = "-";
    }

    if (miLista.ultimoLibro != null) {
        document.getElementById("ultimo").innerHTML = miLista.ultimoLibro.title;
    } else {
        document.getElementById("ultimo").innerHTML = "-";
    }
}