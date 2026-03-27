//1.1 Usa querySelector para mostrar por consola el botón con la clase .showme

const btn = document.querySelector('.showme');
console.log(btn);

//1.2 Usa querySelector para mostrar por consola el h1 con el id #pillado

const h1 = document.querySelector('#pillado');
console.log(h1);

//1.3 Usa querySelector para mostrar por consola todos los p

const p = document.querySelectorAll('p');
console.log(p);

/*1.4 Usa querySelector para mostrar por consola todos los elementos con la clase.pokemon*/

const pokemons = document.querySelectorAll('.pokemon');
console.log(pokemons);

/*1.5 Usa querySelector para mostrar por consola todos los elementos con
el atributo data-function="testMe".*/

const testsme = document.querySelectorAll('[data-function="testMe"]')
console.log(testsme)

/*1.6 Usa querySelector para mostrar por consola el 3 personaje con el atributo
data-function="testMe".*/

const tercerPersonaje = document.querySelectorAll('[data-function="testMe"]')[2];
console.log(tercerPersonaje);
