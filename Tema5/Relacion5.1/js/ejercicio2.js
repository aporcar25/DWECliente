(function () {
    let personas = [
        { codigo: 1, dni: "4455544X", Nombre: "Juan López López", edad: 18 },
        { codigo: 2, dni: "7778888X", Nombre: "Luis Mateo López", edad: 25 },
        { codigo: 3, dni: "6654545M", Nombre: "Pedro Guitierrez López", edad: 41 },
        { codigo: 4, dni: "9998897X", Nombre: "María Guitierrez López", edad: 32 },
    ];

    let tabla = document.createElement("table");

    let filaCabecera = document.createElement("tr");

    let titulos = ["Código", "DNI", "Nombre", "Edad"];

    for (let i = 0; i < titulos.length; i++) {
        let th = document.createElement("th");
        th.textContent = titulos[i];
        filaCabecera.appendChild(th);
    }

    tabla.appendChild(filaCabecera);

    for (let i = 0; i < personas.length; i++) {
        let fila = document.createElement("tr");
        
        let tdCodigo = document.createElement("td");
        tdCodigo.textContent = personas[i].codigo;

        let tdDni = document.createElement("td");
        tdDni.textContent = personas[i].dni;

        let tdNombre = document.createElement("td");
        tdNombre.textContent = personas[i].Nombre;

        let tdEdad = document.createElement("td");
        tdEdad.textContent = personas[i].edad;

        fila.appendChild(tdCodigo);
        fila.appendChild(tdDni);
        fila.appendChild(tdNombre);
        fila.appendChild(tdEdad);
        
        tabla.appendChild(fila);
    }

    document.body.appendChild(tabla);
    tabla.setAttribute("border", "1");
})();