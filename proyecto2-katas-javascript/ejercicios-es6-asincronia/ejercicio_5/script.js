const streamers = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

const input$$ = document.querySelector('[data-function="toFilterStreamers"]');

input$$.addEventListener('input', (event) => {

    const filtro = event.target.value.toLowerCase(); 
    const filtrados = streamers.filter(streamer => {

        return streamer.name.toLowerCase().includes(filtro);
    });

    console.log(filtrados);
});