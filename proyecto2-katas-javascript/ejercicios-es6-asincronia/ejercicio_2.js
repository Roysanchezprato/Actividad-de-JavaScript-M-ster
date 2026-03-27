// 2.1 
{
const pointsList = [32, 54, 21, 64, 75, 43];
const copiaPoints = [...pointsList];

console.log(copiaPoints); 
}

// 2.2

{const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyCopy = {...toy};

console.log(toyCopy);}

// 2.3

{
const pointsList = [32, 54, 21, 64, 75, 43];
const pointsLis2 = [54,87,99,65,32];

const cajaGrande = [...pointsList, ...pointsLis2];
console.log(cajaGrande);
}

//2.4 

{const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyUpdate = {lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk']};

const TheToy = {...toy, ...toyUpdate};

console.log(TheToy);}

//2.5
{
   const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];
const nuevosColores = [ ...colors.slice(0, 2), ...colors.slice(3) ];
console.log(nuevosColores);
}