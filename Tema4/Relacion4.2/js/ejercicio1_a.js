const cuerpo = document.getElementById("cuerpo");
const menu = document.getElementById("menu");
const contenido = document.getElementById("contenido");
const titulo = document.getElementById("titulo");
const parrafoNormal = document.getElementById("parrafoNormal");
const marco = document.getElementById("marco");

const enlaceNormal = document.getElementById("enlaceNormal");
const enlaceMinimalista = document.getElementById("enlaceMinimalista");

let temaActual = "";

function temaNormal() {
    cuerpo.style.backgroundColor = "lightyellow";
    cuerpo.style.borderLeft = "50px solid deepskyblue";
    cuerpo.style.margin = "0";
    cuerpo.style.fontFamily = "Verdana, Arial, sans-serif";
    cuerpo.style.fontSize = "12px";

    menu.style.border = "1px solid blue";
    menu.style.backgroundColor = "lightblue";
    menu.style.margin = "5px 5px 5px 60px";
    menu.style.padding = "2px";
    menu.style.fontWeight = "bold"; 

    contenido.style.marginLeft = "60px";

    titulo.style.fontSize = "18px";

    parrafoNormal.style.display = "block";

    marco.style.border = "1px solid olive";
    marco.style.backgroundColor = "yellow";
    marco.style.padding = "4px";

    temaActual = "normal";
}

function temaMinimalista() {
    cuerpo.style.backgroundColor = "white";
    cuerpo.style.borderLeft = "";
    cuerpo.style.margin = "8px";
    cuerpo.style.fontFamily = "serif";
    cuerpo.style.fontSize = "16px";

    menu.style.border = "none";
    menu.style.backgroundColor = "white";
    menu.style.margin = "0";
    menu.style.padding = "0";
    menu.style.fontWeight = "normal"; 

    contenido.style.marginLeft = "0";

    titulo.style.fontSize = "28px";

    parrafoNormal.style.display = "none";

    marco.style.border = "none";
    marco.style.backgroundColor = "white";
    marco.style.padding = "0";

    temaActual = "minimalista";
}

enlaceNormal.onclick = function () {
    temaNormal();
}

enlaceMinimalista.onclick = function () {
    temaMinimalista();
}

temaNormal();
console.log("Tema inicial: " + temaActual);