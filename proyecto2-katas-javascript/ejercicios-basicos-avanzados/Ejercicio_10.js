/*Calcular un promedio es una tarea extremadamente común, así que prueba a implementar esa funcionalidad en la siguiente función.
Puedes usar este array para probarla:*/

const numbers = [12, 21, 38, 5, 45, 37, 6];
const resultado = average(numbers);
console.log("El porcentaje es:", resultado);

function average(numberList) {
  let sumaTotal = 0;

  for (let i = 0; i < numberList.length; i++) {
    sumaTotal = sumaTotal + numberList[i];
  }

  return sumaTotal/numberList.length;
}
