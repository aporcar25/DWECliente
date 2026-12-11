class Book {
    constructor(title, genre, author, read = false, readDate = null) {
        this.title = title;
        this.genre = genre;
        this.author = author;
        this.read = read;
        this.readDate = readDate;
    }

    marcarLeido() {
        this.read = true;
        this.readDate = new Date(Date.now());
    }

    getFechaLectura() {
        if (this.readDate == null) {
            return "";
        }
        let opciones = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
        return this.readDate.toLocaleDateString("en-US", opciones);
    }
}

class BookList {
    constructor() {
        this.librosLeidos = 0;
        this.librosNoLeidos = 0;
        this.siguienteLibro = null;
        this.libroActual = null;
        this.ultimoLibro = null;
        this.libros = [];
    }

    add(book) {
        this.libros.push(book);

        if (book.read == true) {
            this.librosLeidos++;
        } else {
            this.librosNoLeidos++;

            if (this.libroActual == null) {
                this.libroActual = book;
            } else if (this.siguienteLibro == null) {
                this.siguienteLibro = book;
            }
        }
    }

    finishCurrentBook() {
        if (this.libroActual == null) {
            return false;
        }

        this.libroActual.marcarLeido();
        this.librosLeidos++;
        this.librosNoLeidos--;

        this.ultimoLibro = this.libroActual;
        this.libroActual = this.siguienteLibro;
        this.siguienteLibro = this.buscarSiguienteLibro();

        return true;
    }

    buscarSiguienteLibro() {
        for (let i = 0; i < this.libros.length; i++) {
            if (this.libros[i].read == false && this.libros[i] != this.libroActual) {
                return this.libros[i];
            }
        }
        return null;
    }

    eliminarLibro(posicion) {
        let libro = this.libros[posicion];
        this.libros.splice(posicion, 1);

        if (libro.read == true) {
            this.librosLeidos--;
        } else {
            this.librosNoLeidos--;
        }

        if (libro == this.libroActual) {
            this.libroActual = this.siguienteLibro;
            this.siguienteLibro = this.buscarSiguienteLibro();
        } else if (libro == this.siguienteLibro) {
            this.siguienteLibro = this.buscarSiguienteLibro();
        }

        if (libro == this.ultimoLibro) {
            this.ultimoLibro = null;
        }
    }
}