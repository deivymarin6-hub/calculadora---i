"use strict";

const pantalla = document.querySelector(".pantalla");
const contenedorTeclas = document.querySelector(".contenedorTeclas");

let numero1 = "";
let numero2 = "";
let operador = null;
let escribiendoSegundoNumero = false;


function formatearNumero(valor) {
  if (valor === "" || valor === "Error") return valor;

  const n = Number(valor);
  if (Number.isNaN(n)) return valor;

  
  const partes = n.toString().split(".");
  const parteEntera = partes[0];
  const parteDecimal = partes[1];

 
  const conPuntos = parteEntera.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  return parteDecimal ? `${conPuntos},${parteDecimal}` : conPuntos;
}

contenedorTeclas.addEventListener("click", (e) => {
  const tecla = e.target;

 
  if (!tecla.classList.contains("btnTecla")) return;

  
  const valor = tecla.textContent;

  
  if (valor === "CE") {
    numero1 = "";
    numero2 = "";
    operador = null;
    escribiendoSegundoNumero = false;
    pantalla.value = "";
    return;
  }

  
  if (!isNaN(valor)) {
    
    if (!escribiendoSegundoNumero) {
      numero1 += valor; 
      pantalla.value = formatearNumero(numero1);
    } else {
      numero2 += valor;
      pantalla.value = formatearNumero(numero2);
    }
    return;
  }

  
  if (["+", "-", "*", "/"].includes(valor)) {
    if (numero1 === "") return; 
    operador = valor;
    escribiendoSegundoNumero = true;
    return;
  }

  
  if (valor === "=") {
    if (numero1 === "" || numero2 === "" || !operador) return;

    const n1 = parseFloat(numero1);
    const n2 = parseFloat(numero2);
    let resultado;

    switch (operador) {
      case "+":
        resultado = n1 + n2;
        break;
      case "-":
        resultado = n1 - n2;
        break;
      case "*":
        resultado = n1 * n2;
        break;
      case "/":
        resultado = n2 === 0 ? "Error" : n1 / n2;
        break;
    }

    pantalla.value = formatearNumero(resultado); 
    
    numero1 = resultado === "Error" ? "" : String(resultado);
    numero2 = "";
    operador = null;
    escribiendoSegundoNumero = false;
  }
});
