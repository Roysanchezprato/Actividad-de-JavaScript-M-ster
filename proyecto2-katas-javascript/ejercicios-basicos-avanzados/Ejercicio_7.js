/*Ejercicio 7
Completa esta función para que, al recibir dos números por argumento, te devuelva por consola el más alto de los dos.*/

function greaterNumber(numberOne, numberTwo) {
  if (numberOne < numberTwo) {
    console.log("Soy el número más bajo", numberTwo);
  } else {
    console.log("Soy el número más alto", numberOne);
  }
}

greaterNumber(25, 14)