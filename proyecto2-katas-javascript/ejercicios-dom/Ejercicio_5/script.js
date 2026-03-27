/*Basandote en el array siguiente, crea una lista ul > li dinámicamente en el html
que imprima cada uno de los albums. Que tenga la apariencia de una web completa dentro de lo posible.*/

const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];


const ul = document.createElement('ul');
for (const album of albums) {
    const li = document.createElement('li');
    li.innerText = album;
    ul.appendChild(li);
}
document.body.appendChild(ul);
