//2.1 Inserta dinamicamente en un html un div vacio con javascript.

const newDiv = document.createElement('div');
document.body.appendChild(newDiv);

//2.2 Inserta dinamicamente en un html un div que contenga una p con javascript.

const divWithP = document.createElement('div');
const pInside = document.createElement('p');
divWithP.appendChild(pInside); 
document.body.appendChild(divWithP);

/*2.3 Inserta dinamicamente en un html un div que contenga 6 p utilizando un
	loop con javascript.*/

const containerDiv = document.createElement('div'); 
for (let i = 0; i < 6; i++) {
    const newP = document.createElement('p'); 
    newP.innerText = `Soy el párrafo número ${i + 1}`;
    containerDiv.appendChild(newP); 
}
document.body.appendChild(containerDiv);

/*2.4 Inserta dinamicamente con javascript en un html una p con el
	texto 'Soy dinámico!'.*/

const dynamicP = document.createElement('p');
dynamicP.innerText = '¡Soy dinámico!';
document.body.appendChild(dynamicP);


//2.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'.
const h2 = document.querySelector('.fn-insert-here');
h2.innerText = 'Wubba Lubba dub dub';

/*2.6 Basándote en el siguiente array crea una lista ul > li con
los textos del array.*/

const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];

const ul = document.createElement('ul');
for (const app of apps) {
    const li = document.createElement('li');
    li.innerText = app;
    ul.appendChild(li);
}
document.body.appendChild(ul);

//2.7 Elimina todos los nodos que tengan la clase .fn-remove-me

const elementsToRemove = document.querySelectorAll('.fn-remove-me');
for (const element of elementsToRemove) {
    element.remove(); 
}


//2.8 Inserta una p con el texto 'Voy en medio!' entre los dos div
const midP = document.createElement('p');
midP.innerText = 'Voy en medio!';
const allDivs = document.querySelectorAll('div');
document.body.insertBefore(midP, allDivs[1]);

/*2.9  Inserta p con el texto 'Voy dentro!', dentro de todos los div con la clase
	.fn-insert-here*/

 const ElemetToinsertText = document.querySelectorAll('.fn-insert-here');

for (const element of ElemetToinsertText) {
    const p = document.createElement('p');
    p.innerText = 'Voy dentro!';
    element.appendChild(p);
}