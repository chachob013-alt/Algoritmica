
    function compra() {
      
    let precio = 200;
    let iva = 16;
    let total = (precio+(precio*iva/100));
      alert(total= precio +(precio * iva /100));
      
    }
  
    
function calcular_el_area_y_perimetro(){
    
    let lado = 40;
    let area = ( lado * lado );
    let perimetro = ( lado * 4 );
    alert(area = lado * lado);
    
}
  
    
function nombre_de_usuario(){
    let nombre = prompt("escribir nombre");
    alert("hola"+ nombre);
    
}
  
function consumo_de_combustible(){
    let kilometros = prompt("ingresar kilometros recorridos");
    let litros = prompt("ingresar litos consumidos");
    let consumo =(kilometro/litros)
    console.log(consumo= kilometros/litros);
    console.log("has consumido"+ consumo + "1/km");
    
}
  
function combertidor_de_tiempo(){
    let hora = 2;
    let minuto = 30;
    let segundos = (hora * 60 * 60) + (minuto * 60);
    alert("total en segundos es:" + segundos);
    
}
 
    
function mostrador_de_unidad_y_centena(){
    let numero = prompt("ingrese numero de dos digitos");
    let unidad = numero % 10;
    let decena = (numero - unidad) / 10;
    alert("Unidades:" + unidad + "\nDecenas:" + decena);
    
}
  

function Cantidad_de_Ingredientes(){
    let comensuales = prompt("Ingresar numero de consumidores");
    let papas = comensuales * 200;
    let kilosPapas = papas /1000;
    let huevos = kilosPapas * 5;
    let cebolla = kilosPapas * 300;
    alert(kilosPapas + "kg de papas\n" +
    huevos + " huevos\n" +
    cebolla + "gr de cebolla");
    
}


function intercambio_de_digitos(){
    let varUno = 10;
    let varDos = 30;
    let aux = varUno;
    varUno = varDos;
    varDos = aux;
    
}


function devolver_verdadero_o_falso(){
    let numero = prompt("Ingresar numero");
    let esPar = numero % 2 === 0;
    alert("¿Es Par?" +esPar);
    
}


function Promedio_de_tres_niños(){
    let edad1 = Number(prompt("Edad niño 1"));
    let edad2 = Number(prompt("Edad niño 2"));
    let edad3 = Number(prompt("Edad niño 3"));
    
    let suma = edad1 + edad2 + edad3;
    let promedio = suma / 3;
    let max = Math.max(edad1, edad2, edad3);
    let min = Math.min(edad1, edad2, edad3);
    
    alert("Suma:" + suma +
    "\nPromedio:" + promedio +
    "\nMayor:" + max +
    "\nMenor:" + min);
    
}


function Algoritmo(){
    for (let a = 1; a <=20000; a++){
        let txt = a.toString();
        let inv = txt.split("").reverse().join("");
        if (txt === inv) {
            console.log(a);
        }
    }
    alert("Revisa la consola (F2)");
    
}


function cambiar_de_signo(){
    let numero = Number(prompt("Ingresar numero"));
    let cambio = Math.abs(numero);
    alert("Numero:" + cambio)
    
}


function De_kilometro_a_millas(){
    let km = Number(prompt("velocidad en km/h"));
    let millas = km / 1.6;
    alert("Velocidad en millas/h: " + millas);
    
}


function intercambio_de_enteros(){
    let X = prompt("valor de X");
    let Y = prompt("valor de Y");
    let a = Y;
    Y = X;
    X = a;
    
}


function encontrar_cuadrado(){
    let X = prompt("valor de X");
    let cuadrado = X * X;
    let ultimoDigitoX = X % 10;
    let ultimoDigitoCuadrado = cuadrado %10;
    
    if (ultimoDigitoX === ultimoDigitoCuadrado) {
        alert("Si, el cuadrado de " + X + "termina en el digito:" + ultimoDigitoCuadrado);
    } else {
        alert("No, el cuadrado de " + X + "no termina en el mismo digito.");
    }
}


function El_detector_de_numeros(){
    for (let a = 1; a <= 10; a++) {
        if (a === 8) {
            break;
        }
        alert(a);
    }
}


function programa_con_bucler(){
    let a = 1;
    let num = prompt("Ingresar numero");
    while(a <=10) {
        console.log(num + " x " + a + " = " + (num * a));
        a++;
    }
}

function calcular_calificacion(){
    let nota = prompt("Ingresar nota");
    nota = Number(nota);
    if (nota < 60){
        alert("Reprobado");
    } else if (nota >= 60 && nota <=89) {
        alert ("Aprobado");
    } else if ( nota >= 90 && nota <= 99) {
        alert("Excelente");
    } else if ( nota === 100) {
        alert("¡Puntaje Perfecto!");
    } else {
        alert("Nota invalida");
    }
}


const prompt = require ('prompt-sync')();
let opcion = prompt("elegir del 1 al 18");
console.log(opcion);

switch (opcion){
    case "1": compra(); break;
    case "2": calcular_el_area_y_perimetro(); break;
    case "3": nombre_de_usuario(); break;
    case "4": consumo_de_combustible(); break;
    case "5": conbertidor_de_tiempo(); break;
    case "6": mostrador_de_unidad_y_centena(); break;
    case "7": Cantidad_de_Ingredientes(); break;
    case "8": intercambio_de_digitos(); break;
    case "9": devolver_verdadero_o_falso(); break;
    case "10": Promedio_de_tres_niños(); break;
    case "11": Algoritmo(); break;
    case "12": cambiar_de_signo(); break;
    case "13": De_kilometros_a_milla(); break;
    case "14": intercambio_de_enteros(); break;
    case "15": encontrar_cuadrado(); break;
    case "16": El_detecto_de_numeros(); break;
    case "17": programa_con_bucler(); break;
    case "18": calcular_calificacion(); break;
    default:
    alert("Ejercicio no valido")
}




