const alumnos = [
    { id: 1, nombre: "Juan", curso: "1DAW"},
    { id: 2, nombre: "Antonio", curso: "2DAW"},
    { id: 3, nombre: "Elena", curso: "1ASIR"},
]

const fCreaAlumnos = (arrAlumnos) => {
    arrAlumnos.forEach(alumno => {
        fCreaAlumno(alumno);
    });
}

const fCreaAlumno = (oalumno) => {
    let alumno = document.createElement("p");
    let texto = `${oalumno.id} ${oalumno.nombre} ${oalumno.curso}`;
    let contenido = document.createTextNode(texto);
    alumno.appendChild(contenido);
    document.getElementById("principal").appendChild(alumno);
}

/**
 * Crea un parrafo y lo asocia al nodo del div principal
 */
const fCreaParrafo = (strTexto) => {
    let parrafo = document.createElement("p");
    let contenido = document.createTextNode(strTexto);
    parrafo.appendChild(contenido);
    document.getElementById("principal").appendChild(contenido);

}

function alerta() {
    alert("Hola mundo");
}

function asociaEventos() {
    let btnCreaParrafo = document.getElementById('creaparrafo');
    let btnCreaAlumno = document.getElementById('mostraralumno');

    /* console.log("btnCreaParrafo", btnCreaParrafo);
    btnCreaParrafo.onclick = () => {
        alert("Hola mundo");
        alert("como estas");
    };
    */

    btnCreaParrafo.addEventListener("click", () => fCreaParrafo("Hola..."));
    btnCreaAlumno.addEventListener("click", () => fCreaAlumnos(alumnos));

}


(function () {
    console.log("Ejecutando ejemplo dom 2");
    asociaEventos();
})();