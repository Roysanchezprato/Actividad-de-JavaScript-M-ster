// 4.1 

{const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const older = ages.filter(age => age > 18);

console.log(older);} 

//4.2
{const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const pares = ages.filter(age => age % 2 === 0);

console.log(pares); }

//4.3
{
   const streamers = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

const loleros = streamers.filter(streamer => streamer.gameMorePlayed === 'League of Legends');

console.log(loleros);

}

//4.4 
{
    const streamers = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

const streamersConU = streamers.filter(streamer => streamer.name.includes("u"));

console.log(streamersConU);
}

//4.5

{
    const streamers = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

const streamersLegends = streamers.filter(streamer => 
    streamer.gameMorePlayed.includes('Legends')
);

const resultadoFinal = streamersLegends.map(streamer => {
    if (streamer.age > 35) {
        streamer.gameMorePlayed = streamer.gameMorePlayed.toUpperCase();
    }
    return streamer;
});

console.log(resultadoFinal);
}