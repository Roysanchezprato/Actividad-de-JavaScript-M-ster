/*Ejercicio 11
Calcular promedio mezclado: Crea una función que reciba por parámetro un array y cuando es un valor number lo sume y de lo contrario cuente la longitud del string y lo sume.
Es un poco locura, pero podremos ejercitar nuestra lógica con este ejercicio.
Puedes usar este array para probar tu función:*/

const mixedElements = [
  6,
  1,
  "Marvel",
  1,
  "hamburguesa",
  "10",
  "Prometeo",
  8,
  "Hola mundo",
];

function averageWord(list) {

  let sumaTotal = 0;

  
  for (let i = 0; i < list.length; i++) {
    
    
    if (typeof list[i] === "number") {
 
      sumaTotal += list[i];
    } else {
     
      sumaTotal += list[i].length;
    }
  }

  
  return sumaTotal / list.length;
}
const resultado = averageWord(mixedElements);
console.log("El promedio mezclado es:", resultado);